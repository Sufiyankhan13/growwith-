import { Request, Response } from 'express';
import { AuthService } from '@/services/AuthService';
import { logger } from '@/utils/logger';
import { MetricsService } from '@/middleware/metrics';
import { ValidationError, UnauthorizedError } from '@/middleware/errorHandler';
import type { 
  RegisterRequest, 
  LoginRequest, 
  RefreshTokenRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  OAuthLoginRequest 
} from '@/types/api';

export class AuthController {
  private authService = new AuthService();

  // Register new user
  async register(req: Request, res: Response): Promise<void> {
    try {
      const data: RegisterRequest = req.body;

      // Basic validation
      if (!data.email || !data.password || !data.firstName || !data.lastName) {
        throw new ValidationError('Missing required fields');
      }

      if (!data.terms) {
        throw new ValidationError('You must accept the terms and conditions');
      }

      if (data.password.length < 8) {
        throw new ValidationError('Password must be at least 8 characters long');
      }

      // Get device info
      const deviceInfo = {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        device: this.parseUserAgent(req.get('User-Agent')),
      };

      const result = await this.authService.register(data);

      // Record metrics
      MetricsService.recordUserRegistration(data.userType, 'email');

      logger.info('User registration successful', {
        userId: result.user.id,
        email: result.user.email,
        userType: data.userType,
      });

      res.status(201).json({
        success: true,
        data: result,
        message: 'Registration successful',
      });
    } catch (error) {
      logger.error('Registration failed:', error);
      throw error;
    }
  }

  // Login user
  async login(req: Request, res: Response): Promise<void> {
    try {
      const data: LoginRequest = req.body;

      if (!data.email || !data.password) {
        throw new ValidationError('Email and password are required');
      }

      // Get device info
      const deviceInfo = {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        device: this.parseUserAgent(req.get('User-Agent')),
      };

      const result = await this.authService.login(data, deviceInfo);

      logger.info('User login successful', {
        userId: result.user.id,
        email: result.user.email,
      });

      res.json({
        success: true,
        data: result,
        message: 'Login successful',
      });
    } catch (error) {
      logger.error('Login failed:', error);
      throw error;
    }
  }

  // OAuth login
  async googleOAuth(req: Request, res: Response): Promise<void> {
    await this.handleOAuth(req, res, 'google');
  }

  async linkedinOAuth(req: Request, res: Response): Promise<void> {
    await this.handleOAuth(req, res, 'linkedin');
  }

  async githubOAuth(req: Request, res: Response): Promise<void> {
    await this.handleOAuth(req, res, 'github');
  }

  private async handleOAuth(req: Request, res: Response, provider: 'google' | 'linkedin' | 'github'): Promise<void> {
    try {
      const { code, redirectUri } = req.body;

      if (!code || !redirectUri) {
        throw new ValidationError('OAuth code and redirect URI are required');
      }

      const data: OAuthLoginRequest = {
        code,
        redirectUri,
        provider,
      };

      const deviceInfo = {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        device: this.parseUserAgent(req.get('User-Agent')),
      };

      const result = await this.authService.oauthLogin(data, deviceInfo);

      // Record metrics
      MetricsService.recordUserRegistration('job_seeker', provider);

      logger.info('OAuth login successful', {
        userId: result.user.id,
        provider,
      });

      res.json({
        success: true,
        data: result,
        message: 'OAuth login successful',
      });
    } catch (error) {
      logger.error(`${provider} OAuth failed:`, error);
      throw error;
    }
  }

  // Refresh access token
  async refreshToken(req: Request, res: Response): Promise<void> {
    try {
      const data: RefreshTokenRequest = req.body;

      if (!data.refreshToken) {
        throw new ValidationError('Refresh token is required');
      }

      const result = await this.authService.refreshToken(data);

      res.json({
        success: true,
        data: result,
        message: 'Token refreshed successfully',
      });
    } catch (error) {
      logger.error('Token refresh failed:', error);
      throw error;
    }
  }

  // Logout user
  async logout(req: Request, res: Response): Promise<void> {
    try {
      if (!req.sessionId) {
        throw new UnauthorizedError('No active session');
      }

      await this.authService.logout(req.sessionId);

      logger.info('User logout successful', {
        userId: req.user?.userId,
        sessionId: req.sessionId,
      });

      res.json({
        success: true,
        message: 'Logout successful',
      });
    } catch (error) {
      logger.error('Logout failed:', error);
      throw error;
    }
  }

  // Logout all sessions
  async logoutAll(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      await this.authService.logoutAll(req.user.userId);

      logger.info('All sessions logged out', {
        userId: req.user.userId,
      });

      res.json({
        success: true,
        message: 'All sessions logged out successfully',
      });
    } catch (error) {
      logger.error('Logout all failed:', error);
      throw error;
    }
  }

  // Forgot password
  async forgotPassword(req: Request, res: Response): Promise<void> {
    try {
      const data: ForgotPasswordRequest = req.body;

      if (!data.email) {
        throw new ValidationError('Email is required');
      }

      await this.authService.forgotPassword(data);

      // Always return success to prevent email enumeration
      res.json({
        success: true,
        message: 'If an account with this email exists, a password reset link has been sent',
      });
    } catch (error) {
      logger.error('Forgot password failed:', error);
      // Don't expose the actual error for security
      res.json({
        success: true,
        message: 'If an account with this email exists, a password reset link has been sent',
      });
    }
  }

  // Reset password
  async resetPassword(req: Request, res: Response): Promise<void> {
    try {
      const data: ResetPasswordRequest = req.body;

      if (!data.token || !data.password) {
        throw new ValidationError('Reset token and new password are required');
      }

      if (data.password.length < 8) {
        throw new ValidationError('Password must be at least 8 characters long');
      }

      await this.authService.resetPassword(data);

      res.json({
        success: true,
        message: 'Password reset successful',
      });
    } catch (error) {
      logger.error('Password reset failed:', error);
      throw error;
    }
  }

  // Change password
  async changePassword(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const data: ChangePasswordRequest = req.body;

      if (!data.currentPassword || !data.newPassword) {
        throw new ValidationError('Current password and new password are required');
      }

      if (data.newPassword.length < 8) {
        throw new ValidationError('New password must be at least 8 characters long');
      }

      await this.authService.changePassword(req.user.userId, data);

      logger.info('Password changed successfully', {
        userId: req.user.userId,
      });

      res.json({
        success: true,
        message: 'Password changed successfully',
      });
    } catch (error) {
      logger.error('Password change failed:', error);
      throw error;
    }
  }

  // Get current user profile
  async getProfile(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      // This could be enhanced to get full profile from UserService
      res.json({
        success: true,
        data: {
          user: req.user,
        },
        message: 'Profile retrieved successfully',
      });
    } catch (error) {
      logger.error('Get profile failed:', error);
      throw error;
    }
  }

  // Email verification (placeholder)
  async verifyEmail(req: Request, res: Response): Promise<void> {
    try {
      const { token } = req.body;

      if (!token) {
        throw new ValidationError('Verification token is required');
      }

      // TODO: Implement email verification logic
      
      res.json({
        success: true,
        message: 'Email verified successfully',
      });
    } catch (error) {
      logger.error('Email verification failed:', error);
      throw error;
    }
  }

  // Resend verification email (placeholder)
  async resendVerification(req: Request, res: Response): Promise<void> {
    try {
      const { email } = req.body;

      if (!email) {
        throw new ValidationError('Email is required');
      }

      // TODO: Implement resend verification logic

      res.json({
        success: true,
        message: 'Verification email sent',
      });
    } catch (error) {
      logger.error('Resend verification failed:', error);
      throw error;
    }
  }

  // Helper method to parse user agent
  private parseUserAgent(userAgent?: string): any {
    if (!userAgent) return {};

    // Basic user agent parsing (you might want to use a library like ua-parser-js)
    const isMobile = /Mobile|Android|iPhone|iPad/.test(userAgent);
    const browser = userAgent.includes('Chrome') ? 'Chrome' : 
                   userAgent.includes('Firefox') ? 'Firefox' :
                   userAgent.includes('Safari') ? 'Safari' : 'Unknown';

    return {
      isMobile,
      browser,
      raw: userAgent,
    };
  }
}