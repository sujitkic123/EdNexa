export function welcomeTemplate({
    name,
    message,
}: {
    name: string;
    message?: string;
}) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Welcome to CareerNexa - Career Guidance Platform</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            margin: 0;
            padding: 0;
            background: linear-gradient(135deg, #f0f4ff 0%, #e8edf5 100%);
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
            line-height: 1.6;
        }
        
        .email-wrapper {
            max-width: 600px;
            margin: 40px auto;
            padding: 20px;
        }
        
        .email-container {
            background: #ffffff;
            border-radius: 32px;
            overflow: hidden;
            box-shadow: 0 20px 60px rgba(37, 99, 235, 0.15), 0 8px 24px rgba(0, 0, 0, 0.06);
            transition: transform 0.2s ease;
        }
        
        .email-container:hover {
            transform: translateY(-2px);
        }
        
        /* Header Section - Career Theme */
        .header {
            background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 40%, #2563eb 100%);
            padding: 48px 40px 40px;
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        
        .header::before {
            content: '🚀';
            position: absolute;
            top: -30%;
            right: -10%;
            font-size: 120px;
            opacity: 0.06;
            pointer-events: none;
            transform: rotate(15deg);
        }
        
        .header::after {
            content: '⭐';
            position: absolute;
            bottom: -20%;
            left: -5%;
            font-size: 100px;
            opacity: 0.04;
            pointer-events: none;
            transform: rotate(-10deg);
        }
        
        .icon-circle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 88px;
            height: 88px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(8px);
            font-size: 44px;
            margin-bottom: 16px;
            position: relative;
            z-index: 1;
            border: 2px solid rgba(255, 255, 255, 0.15);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        }
        
        .header h1 {
            font-size: 34px;
            font-weight: 900;
            color: #ffffff;
            margin: 12px 0 6px;
            letter-spacing: -0.5px;
            position: relative;
            z-index: 1;
        }
        
        .header .subtitle {
            font-size: 16px;
            color: #93c5fd;
            font-weight: 400;
            position: relative;
            z-index: 1;
            letter-spacing: 0.5px;
        }
        
        .header .badge {
            display: inline-block;
            background: rgba(255, 255, 255, 0.12);
            padding: 4px 16px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            color: #bfdbfe;
            margin-top: 12px;
            letter-spacing: 0.5px;
            backdrop-filter: blur(4px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            position: relative;
            z-index: 1;
        }
        
        /* Body Section */
        .body-content {
            padding: 40px 40px 32px;
        }
        
        .greeting {
            font-size: 22px;
            font-weight: 800;
            color: #0f172a;
            margin-bottom: 12px;
        }
        
        .greeting span {
            background: linear-gradient(135deg, #2563eb, #1e3a5f);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .message-text {
            font-size: 16px;
            line-height: 1.8;
            color: #334155;
            margin-bottom: 28px;
        }
        
        .message-text strong {
            color: #2563eb;
            font-weight: 600;
        }
        
        /* Career Features Grid - Student Focused */
        .features-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            background: linear-gradient(135deg, #f8faff, #f1f5f9);
            border-radius: 20px;
            padding: 24px;
            margin-bottom: 32px;
            border: 1px solid #e2e8f0;
        }
        
        .feature-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 4px;
        }
        
        .feature-icon {
            font-size: 20px;
            flex-shrink: 0;
        }
        
        .feature-item span {
            font-size: 14px;
            font-weight: 500;
            color: #0f172a;
        }
        
        /* CTA Button - Career Focused */
        .cta-wrapper {
            text-align: center;
            margin: 28px 0 8px;
        }
        
        .cta-button {
            display: inline-block;
            padding: 16px 48px;
            font-size: 16px;
            font-weight: 700;
            color: #ffffff;
            background: linear-gradient(135deg, #2563eb, #1e3a5f);
            border-radius: 14px;
            text-decoration: none;
            transition: all 0.3s ease;
            box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
            letter-spacing: 0.3px;
        }
        
        .cta-button:hover {
            transform: translateY(-2px) scale(1.02);
            box-shadow: 0 8px 32px rgba(37, 99, 235, 0.4);
        }
        
        .cta-button:active {
            transform: translateY(0) scale(0.98);
        }
        
        .help-text {
            text-align: center;
            font-size: 14px;
            color: #64748b;
            margin-top: 28px;
            line-height: 1.7;
        }
        
        .help-text a {
            color: #2563eb;
            text-decoration: none;
            font-weight: 500;
        }
        
        .help-text a:hover {
            text-decoration: underline;
        }
        
        /* Career Tips Section */
        .tips-section {
            background: linear-gradient(135deg, #f0f7ff, #e8edf5);
            border-radius: 16px;
            padding: 20px 24px;
            margin: 24px 0 28px;
            border-left: 4px solid #2563eb;
        }
        
        .tips-section h4 {
            font-size: 15px;
            font-weight: 700;
            color: #0f172a;
            margin-bottom: 8px;
        }
        
        .tips-section ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        .tips-section ul li {
            font-size: 14px;
            color: #334155;
            padding: 4px 0;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .tips-section ul li::before {
            content: '💡';
            font-size: 14px;
        }
        
        /* Footer */
        .footer {
            background: #fafbff;
            padding: 32px 40px 28px;
            text-align: center;
            border-top: 1px solid #e2e8f0;
        }
        
        .footer-brand {
            font-size: 20px;
            font-weight: 900;
            color: #0f172a;
            letter-spacing: -0.3px;
        }
        
        .footer-brand span {
            background: linear-gradient(135deg, #2563eb, #1e3a5f);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .footer-tagline {
            font-size: 14px;
            color: #64748b;
            margin: 6px 0 16px;
            font-weight: 400;
        }
        
        .footer-divider {
            width: 40px;
            height: 2px;
            background: linear-gradient(90deg, #2563eb, #1e3a5f);
            margin: 0 auto 16px;
            border-radius: 4px;
        }
        
        .footer-social {
            display: flex;
            justify-content: center;
            gap: 16px;
            margin: 12px 0 16px;
        }
        
        .footer-social a {
            color: #94a3b8;
            text-decoration: none;
            font-size: 20px;
            transition: color 0.2s ease;
        }
        
        .footer-social a:hover {
            color: #2563eb;
        }
        
        .footer-copyright {
            font-size: 13px;
            color: #94a3b8;
            font-weight: 400;
        }
        
        /* Responsive */
        @media (max-width: 480px) {
            .email-wrapper {
                padding: 12px;
                margin: 20px auto;
            }
            
            .header {
                padding: 32px 24px 28px;
            }
            
            .header h1 {
                font-size: 26px;
            }
            
            .body-content {
                padding: 28px 24px 24px;
            }
            
            .features-grid {
                grid-template-columns: 1fr;
                padding: 20px;
                gap: 4px;
            }
            
            .footer {
                padding: 24px 24px 20px;
            }
            
            .cta-button {
                padding: 14px 32px;
                font-size: 15px;
                width: 100%;
            }
            
            .icon-circle {
                width: 72px;
                height: 72px;
                font-size: 36px;
            }
            
            .tips-section {
                padding: 16px 18px;
            }
        }
    </style>
</head>
<body>
    <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#f0f4ff 0%,#e8edf5 100%);padding:20px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:32px;overflow:hidden;box-shadow:0 20px 60px rgba(37,99,235,0.15),0 8px 24px rgba(0,0,0,0.06);">
                    
                    <!-- Header -->
                    <tr>
                        <td style="background:linear-gradient(135deg,#0f172a 0%,#1e3a5f 40%,#2563eb 100%);padding:48px 40px 40px;text-align:center;position:relative;">
                            <div style="display:inline-flex;align-items:center;justify-content:center;width:88px;height:88px;border-radius:50%;background:rgba(255,255,255,0.12);backdrop-filter:blur(8px);font-size:44px;margin-bottom:16px;border:2px solid rgba(255,255,255,0.15);box-shadow:0 8px 32px rgba(0,0,0,0.15);">
                                🎯
                            </div>
                            <h1 style="font-size:34px;font-weight:900;color:#ffffff;margin:12px 0 6px;letter-spacing:-0.5px;">
                                EdNexa
                            </h1>
                            <p style="font-size:16px;color:#93c5fd;font-weight:400;letter-spacing:0.5px;margin:0;">
                                Your Career Guidance Partner
                            </p>
                            <div style="display:inline-block;background:rgba(255,255,255,0.12);padding:4px 16px;border-radius:20px;font-size:12px;font-weight:600;color:#bfdbfe;margin-top:12px;letter-spacing:0.5px;backdrop-filter:blur(4px);border:1px solid rgba(255,255,255,0.08);">
                                🌟 For Students & Graduates
                            </div>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:40px 40px 32px;">
                            <p style="font-size:22px;font-weight:800;color:#0f172a;margin-bottom:12px;">
                                Hello <span style="background:linear-gradient(135deg,#2563eb,#1e3a5f);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">${name}</span>! 👋
                            </p>
                            
                            <p style="font-size:16px;line-height:1.8;color:#334155;margin-bottom:28px;">
                                ${message ??
                                "Welcome to <strong style='color:#2563eb;font-weight:600;'>CareerNexa</strong> — your personalized career guidance platform! We're excited to help you discover your potential, explore career paths, and map out your professional journey. Your account is now active and you're ready to take the first step toward a successful future."
                                }
                            </p>

                            <!-- Career Tips Section -->
                            <div style="background:linear-gradient(135deg,#f0f7ff,#e8edf5);border-radius:16px;padding:20px 24px;margin:24px 0 28px;border-left:4px solid #2563eb;">
                                <h4 style="font-size:15px;font-weight:700;color:#0f172a;margin-bottom:8px;">🚀 Your Career Journey Starts Here</h4>
                                <ul style="list-style:none;padding:0;margin:0;">
                                    <li style="font-size:14px;color:#334155;padding:4px 0;display:flex;align-items:center;gap:8px;">
                                        <span style="font-size:14px;">💡</span> Discover careers that match your skills and interests
                                    </li>
                                    <li style="font-size:14px;color:#334155;padding:4px 0;display:flex;align-items:center;gap:8px;">
                                        <span style="font-size:14px;">📚</span> Access personalized learning recommendations
                                    </li>
                                    <li style="font-size:14px;color:#334155;padding:4px 0;display:flex;align-items:center;gap:8px;">
                                        <span style="font-size:14px;">🤝</span> Connect with industry mentors and experts
                                    </li>
                                </ul>
                            </div>

                            <!-- Features Grid - Career Focused -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#f8faff,#f1f5f9);border-radius:20px;padding:24px;margin-bottom:32px;border:1px solid #e2e8f0;">
                                <tr>
                                    <td style="padding:0;">
                                        <table width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="padding:8px 4px;display:flex;align-items:center;gap:10px;">
                                                    <span style="font-size:20px;">🎯</span>
                                                    <span style="font-size:14px;font-weight:500;color:#0f172a;">Career Assessment</span>
                                                </td>
                                                <td style="padding:8px 4px;display:flex;align-items:center;gap:10px;">
                                                    <span style="font-size:20px;">🗺️</span>
                                                    <span style="font-size:14px;font-weight:500;color:#0f172a;">Career Roadmap</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding:8px 4px;display:flex;align-items:center;gap:10px;">
                                                    <span style="font-size:20px;">📊</span>
                                                    <span style="font-size:14px;font-weight:500;color:#0f172a;">Skill Development</span>
                                                </td>
                                                <td style="padding:8px 4px;display:flex;align-items:center;gap:10px;">
                                                    <span style="font-size:20px;">🌟</span>
                                                    <span style="font-size:14px;font-weight:500;color:#0f172a;">Mentorship Program</span>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <!-- CTA Button -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0 8px;">
                                <tr>
                                    <td align="center">
                                        <a href="https://ednexa.online" style="display:inline-block;padding:16px 48px;font-size:16px;font-weight:700;color:#ffffff;background:linear-gradient(135deg,#2563eb,#1e3a5f);border-radius:14px;text-decoration:none;box-shadow:0 4px 16px rgba(37,99,235,0.3);letter-spacing:0.3px;">
                                            Explore Your Career Path →
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            <p style="text-align:center;font-size:14px;color:#64748b;margin-top:28px;line-height:1.7;">
                                Have questions about your career path? <br />
                                Our career counselors are here to help you succeed.
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background:#fafbff;padding:32px 40px 28px;text-align:center;border-top:1px solid #e2e8f0;">
                            <h3 style="font-size:20px;font-weight:900;color:#0f172a;letter-spacing:-0.3px;margin:0;">
                                <span style="background:linear-gradient(135deg,#2563eb,#1e3a5f);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">EdNexa</span>
                            </h3>
                            <p style="font-size:14px;color:#64748b;margin:6px 0 16px;font-weight:400;">
                                Guiding Students to Their Dream Careers
                            </p>
                            <div style="width:40px;height:2px;background:linear-gradient(90deg,#2563eb,#1e3a5f);margin:0 auto 16px;border-radius:4px;"></div>
                            <div style="display:flex;justify-content:center;gap:16px;margin:12px 0 16px;">
                                <a href="#" style="color:#94a3b8;text-decoration:none;font-size:20px;">📘</a>
                                <a href="#" style="color:#94a3b8;text-decoration:none;font-size:20px;">🐦</a>
                                <a href="#" style="color:#94a3b8;text-decoration:none;font-size:20px;">💼</a>
                                <a href="#" style="color:#94a3b8;text-decoration:none;font-size:20px;">📺</a>
                            </div>
                            <p style="font-size:13px;color:#94a3b8;font-weight:400;margin:0;">
                                © ${new Date().getFullYear()} EdNexa. All Rights Reserved.
                            </p>
                            <p style="font-size:12px;color:#cbd5e1;margin:6px 0 0;">
                                Empowering students worldwide to build meaningful careers
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>
`;
}