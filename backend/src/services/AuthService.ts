import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';

import { config } from '@/config/environment';
import { logger } from '@/utils/logger';
import { cache } from '@/config/redis';
import db from '@/config/database';
import type { 
  User, 
  UserProfile, 
  UserSession, 
  PasswordResetToken,
  OAuthAccount 
} from '@/types/database';
import type { 
  RegisterRequest, 
  LoginRequest, 
  AuthResponse, 
  UserWithProfile,
  OAuthLoginRequest,
  RefreshTokenRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest
} from '@/types/api';

export interface JWTPayload {
  userId: string;
  email: string;
  userType: string;
  sessionId: string;
  iat: number;
  exp: number;
}

export class AuthService {
  private readonly JWT_SECRET = config.auth.jwtSecret;
  private readonly JWT_REFRESH_SECRET = config.auth.jwtRefreshSecret;
  private readonly JWT_EXPIRES_IN = config.auth.jwtExpiresIn;
  private readonly JWT_REFRESH_EXPIRES_IN = config.auth.jwtRefreshExpiresIn;
  private readonly BCRYPT_ROUNDS = config.auth.bcryptRounds;

  // Register new user
  async register(data: RegisterRequest): Promise<AuthResponse> {
    try {
      // Check if user already exists
      const existingUser = await db('users')
        .where('email', data.email.toLowerCase())
        .first();

      if (existingUser) {
        throw new Error('User already exists with this email');
      }

      // Hash password
      const passwordHash = await bcrypt.hash(data.password, this.BCRYPT_ROUNDS);

      // Generate email verification token
      const emailVerificationToken = crypto.randomBytes(32).toString('hex');

      // Create user in transaction
      const user = await db.transaction(async (trx) => {
        // Insert user
        const [newUser] = await trx('users')
          .insert({
            email: data.email.toLowerCase(),
            password_hash: passwordHash,
            user_type: data.userType,
            email_verification_token: emailVerificationToken,
          })
          .returning('*');

        // Insert user profile
        await trx('user_profiles').insert({
          user_id: newUser.id,
          first_name: data.firstName,
          last_name: data.lastName,
          is_expert: data.userType === 'expert',
          is_recruiter: data.userType === 'recruiter',
        });

        return newUser;
      });

      // Generate tokens
      const tokens = await this.generateTokens(user);

      // Get user with profile
      const userWithProfile = await this.getUserWithProfile(user.id);

      logger.info('User registered successfully', {
        userId: user.id,
        email: user.email,
        userType: user.user_type,
      });

      return {
        user: userWithProfile,
        ...tokens,
      };
    } catch (error) {
      logger.error('Registration failed:', error);
      throw error;
    }
  }

  // Login user
  async login(data: LoginRequest, deviceInfo?: any): Promise<AuthResponse> {
    try {
      // Find user by email
      const user = await db('users')
        .where('email', data.email.toLowerCase())
        .where('status', 'active')
        .first();

      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Check password
      if (!user.password_hash) {
        throw new Error('Please login with your social account');
      }

      const isValidPassword = await bcrypt.compare(data.password, user.password_hash);
      if (!isValidPassword) {
        throw new Error('Invalid email or password');
      }

      // Update last login
      await db('users')
        .where('id', user.id)
        .update({
          last_login_at: new Date(),
          last_login_ip: deviceInfo?.ip,
        });

      // Generate tokens
      const tokens = await this.generateTokens(user, deviceInfo);

      // Get user with profile
      const userWithProfile = await this.getUserWithProfile(user.id);

      logger.info('User logged in successfully', {
        userId: user.id,
        email: user.email,
      });

      return {
        user: userWithProfile,
        ...tokens,
      };
    } catch (error) {
      logger.error('Login failed:', error);
      throw error;
    }
  }

  // OAuth login
  async oauthLogin(data: OAuthLoginRequest, deviceInfo?: any): Promise<AuthResponse> {
    try {
      // This would integrate with actual OAuth providers
      // For now, this is a placeholder implementation
      const providerUserData = await this.getOAuthUserData(data);

      // Check if OAuth account exists
      let oauthAccount = await db('oauth_accounts')
        .where('provider', data.provider)
        .where('provider_account_id', providerUserData.id)
        .first();

      let user: User;

      if (oauthAccount) {
        // Existing OAuth user
        user = await db('users').where('id', oauthAccount.user_id).first();
      } else {
        // Check if user exists with email
        const existingUser = await db('users')
          .where('email', providerUserData.email.toLowerCase())
          .first();

        if (existingUser) {
          // Link OAuth account to existing user
          await db('oauth_accounts').insert({
            user_id: existingUser.id,
            provider: data.provider,
            provider_account_id: providerUserData.id,
            provider_account_email: providerUserData.email,
            provider_data: providerUserData,
          });

          user = existingUser;
        } else {
          // Create new user
          user = await db.transaction(async (trx) => {
            const [newUser] = await trx('users')
              .insert({
                email: providerUserData.email.toLowerCase(),
                user_type: 'job_seeker',
                email_verified: true,
                email_verified_at: new Date(),
              })
              .returning('*');

            // Create profile
            await trx('user_profiles').insert({
              user_id: newUser.id,
              first_name: providerUserData.firstName,
              last_name: providerUserData.lastName,
              avatar_url: providerUserData.picture,
            });

            // Create OAuth account
            await trx('oauth_accounts').insert({
              user_id: newUser.id,
              provider: data.provider,
              provider_account_id: providerUserData.id,
              provider_account_email: providerUserData.email,
              provider_data: providerUserData,
            });

            return newUser;
          });
        }
      }

      // Generate tokens
      const tokens = await this.generateTokens(user, deviceInfo);

      // Get user with profile
      const userWithProfile = await this.getUserWithProfile(user.id);

      logger.info('OAuth login successful', {
        userId: user.id,
        provider: data.provider,
      });

      return {
        user: userWithProfile,
        ...tokens,
      };
    } catch (error) {
      logger.error('OAuth login failed:', error);
      throw error;
    }
  }

  // Refresh access token
  async refreshToken(data: RefreshTokenRequest): Promise<AuthResponse> {
    try {
      // Verify refresh token
      const payload = jwt.verify(data.refreshToken, this.JWT_REFRESH_SECRET) as any;

      // Find session
      const session = await db('user_sessions')
        .where('id', payload.sessionId)
        .where('is_active', true)
        .where('expires_at', '>', new Date())
        .first();

      if (!session) {
        throw new Error('Invalid or expired refresh token');
      }

      // Get user
      const user = await db('users')
        .where('id', session.user_id)
        .where('status', 'active')
        .first();

      if (!user) {
        throw new Error('User not found');
      }

      // Generate new tokens
      const tokens = await this.generateTokens(user, null, session.id);

      // Get user with profile
      const userWithProfile = await this.getUserWithProfile(user.id);

      return {
        user: userWithProfile,
        ...tokens,
      };
    } catch (error) {
      logger.error('Token refresh failed:', error);
      throw error;
    }
  }

  // Logout user
  async logout(sessionId: string): Promise<void> {
    try {
      await db('user_sessions')
        .where('id', sessionId)
        .update({ is_active: false });

      logger.info('User logged out', { sessionId });
    } catch (error) {
      logger.error('Logout failed:', error);
      throw error;
    }
  }

  // Logout all sessions
  async logoutAll(userId: string): Promise<void> {
    try {
      await db('user_sessions')
        .where('user_id', userId)
        .update({ is_active: false });

      logger.info('All sessions logged out', { userId });
    } catch (error) {
      logger.error('Logout all failed:', error);
      throw error;
    }
  }

  // Forgot password
  async forgotPassword(data: ForgotPasswordRequest): Promise<void> {
    try {
      const user = await db('users')
        .where('email', data.email.toLowerCase())
        .where('status', 'active')
        .first();

      if (!user) {
        // Don't reveal if email exists
        return;
      }

      // Generate reset token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

      // Store reset token
      await db('password_reset_tokens').insert({
        user_id: user.id,
        token_hash: tokenHash,
        expires_at: expiresAt,
      });

      // TODO: Send email with reset link
      logger.info('Password reset requested', {
        userId: user.id,
        email: user.email,
      });
    } catch (error) {
      logger.error('Forgot password failed:', error);
      throw error;
    }
  }

  // Reset password
  async resetPassword(data: ResetPasswordRequest): Promise<void> {
    try {
      const tokenHash = crypto.createHash('sha256').update(data.token).digest('hex');

      const resetToken = await db('password_reset_tokens')
        .where('token_hash', tokenHash)
        .where('used', false)
        .where('expires_at', '>', new Date())
        .first();

      if (!resetToken) {
        throw new Error('Invalid or expired reset token');
      }

      // Hash new password
      const passwordHash = await bcrypt.hash(data.password, this.BCRYPT_ROUNDS);

      // Update password and mark token as used
      await db.transaction(async (trx) => {
        await trx('users')
          .where('id', resetToken.user_id)
          .update({ password_hash: passwordHash });

        await trx('password_reset_tokens')
          .where('id', resetToken.id)
          .update({
            used: true,
            used_at: new Date(),
          });

        // Logout all sessions
        await trx('user_sessions')
          .where('user_id', resetToken.user_id)
          .update({ is_active: false });
      });

      logger.info('Password reset successful', {
        userId: resetToken.user_id,
      });
    } catch (error) {
      logger.error('Password reset failed:', error);
      throw error;
    }
  }

  // Change password
  async changePassword(userId: string, data: ChangePasswordRequest): Promise<void> {
    try {
      const user = await db('users').where('id', userId).first();
      if (!user) {
        throw new Error('User not found');
      }

      // Verify current password
      if (user.password_hash) {
        const isValidPassword = await bcrypt.compare(data.currentPassword, user.password_hash);
        if (!isValidPassword) {
          throw new Error('Current password is incorrect');
        }
      }

      // Hash new password
      const passwordHash = await bcrypt.hash(data.newPassword, this.BCRYPT_ROUNDS);

      // Update password
      await db('users')
        .where('id', userId)
        .update({ password_hash: passwordHash });

      logger.info('Password changed successfully', { userId });
    } catch (error) {
      logger.error('Password change failed:', error);
      throw error;
    }
  }

  // Verify JWT token
  async verifyToken(token: string): Promise<JWTPayload> {
    try {
      const payload = jwt.verify(token, this.JWT_SECRET) as JWTPayload;

      // Check if session is still valid
      const session = await cache.get(`session:${payload.sessionId}`);
      if (!session) {
        // Check database
        const dbSession = await db('user_sessions')
          .where('id', payload.sessionId)
          .where('is_active', true)
          .where('expires_at', '>', new Date())
          .first();

        if (!dbSession) {
          throw new Error('Session expired');
        }

        // Cache session
        await cache.set(`session:${payload.sessionId}`, dbSession, 300); // 5 minutes
      }

      return payload;
    } catch (error) {
      logger.error('Token verification failed:', error);
      throw error;
    }
  }

  // Private helper methods
  private async generateTokens(
    user: User, 
    deviceInfo?: any, 
    existingSessionId?: string
  ): Promise<{ accessToken: string; refreshToken: string; expiresIn: number }> {
    const sessionId = existingSessionId || uuidv4();

    // Create JWT payload
    const jwtPayload: Omit<JWTPayload, 'iat' | 'exp'> = {
      userId: user.id,
      email: user.email,
      userType: user.user_type,
      sessionId,
    };

    // Generate access token
    const accessToken = jwt.sign(jwtPayload, this.JWT_SECRET, {
      expiresIn: this.JWT_EXPIRES_IN,
    });

    // Generate refresh token
    const refreshToken = jwt.sign(
      { userId: user.id, sessionId },
      this.JWT_REFRESH_SECRET,
      { expiresIn: this.JWT_REFRESH_EXPIRES_IN }
    );

    // Calculate expiry
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    // Store/update session
    if (!existingSessionId) {
      const tokenHash = crypto.createHash('sha256').update(accessToken).digest('hex');
      const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');

      await db('user_sessions').insert({
        id: sessionId,
        user_id: user.id,
        token_hash: tokenHash,
        refresh_token_hash: refreshTokenHash,
        device_info: deviceInfo,
        ip_address: deviceInfo?.ip,
        expires_at: expiresAt,
        last_used_at: new Date(),
      });
    } else {
      await db('user_sessions')
        .where('id', sessionId)
        .update({ last_used_at: new Date() });
    }

    // Cache session for quick access
    await cache.set(`session:${sessionId}`, { user_id: user.id, is_active: true }, 300);

    return {
      accessToken,
      refreshToken,
      expiresIn: 15 * 60, // 15 minutes in seconds
    };
  }

  private async getUserWithProfile(userId: string): Promise<UserWithProfile> {
    const result = await db('users')
      .leftJoin('user_profiles', 'users.id', 'user_profiles.user_id')
      .where('users.id', userId)
      .select([
        'users.*',
        'user_profiles.first_name',
        'user_profiles.last_name',
        'user_profiles.headline',
        'user_profiles.summary',
        'user_profiles.location',
        'user_profiles.avatar_url',
        'user_profiles.banner_url',
        'user_profiles.website_url',
        'user_profiles.linkedin_url',
        'user_profiles.github_url',
        'user_profiles.twitter_url',
        'user_profiles.portfolio_url',
        'user_profiles.phone',
        'user_profiles.is_expert',
        'user_profiles.is_recruiter',
        'user_profiles.preferences',
      ])
      .first();

    if (!result) {
      throw new Error('User not found');
    }

    // Structure the response
    const user: UserWithProfile = {
      id: result.id,
      email: result.email,
      user_type: result.user_type,
      status: result.status,
      email_verified: result.email_verified,
      email_verified_at: result.email_verified_at,
      last_login_at: result.last_login_at,
      last_login_ip: result.last_login_ip,
      created_at: result.created_at,
      updated_at: result.updated_at,
      profile: {
        id: userId, // Profile ID same as user ID for simplicity
        user_id: userId,
        first_name: result.first_name,
        last_name: result.last_name,
        headline: result.headline,
        summary: result.summary,
        location: result.location,
        avatar_url: result.avatar_url,
        banner_url: result.banner_url,
        website_url: result.website_url,
        linkedin_url: result.linkedin_url,
        github_url: result.github_url,
        twitter_url: result.twitter_url,
        portfolio_url: result.portfolio_url,
        phone: result.phone,
        is_expert: result.is_expert,
        is_recruiter: result.is_recruiter,
        preferences: result.preferences,
        created_at: result.created_at,
        updated_at: result.updated_at,
      },
    };

    return user;
  }

  private async getOAuthUserData(data: OAuthLoginRequest): Promise<any> {
    // This would integrate with actual OAuth providers
    // For development, return mock data
    return {
      id: 'mock_oauth_id',
      email: 'user@example.com',
      firstName: 'John',
      lastName: 'Doe',
      picture: 'https://via.placeholder.com/150',
    };
  }
}