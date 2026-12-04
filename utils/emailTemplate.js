exports.sendEmailTemplate = (name, otp, otpExpiresAt)=>{
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Verify your account | The Curve Africa</title>
  <style>
    /* Reset & Base */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    body {
      margin: 0;
      padding: 0;
      background-color: #eef1f5;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      color: #1e293b;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }

    /* Layout */
    .wrapper {
      width: 100%;
      table-layout: fixed;
      background-color: #eef1f5;
      padding: 40px 16px;
    }
    .main-card {
      background-color: #ffffff;
      margin: 0 auto;
      width: 100%;
      max-width: 560px;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05);
      overflow: hidden;
    }

    /* Brand Header */
    .header {
      background-color: #0b192c;
      padding: 30px 36px;
      text-align: center;
      border-bottom: 3px solid #c59b27;
    }
    .brand-name {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #ffffff;
      text-transform: uppercase;
      text-decoration: none;
      margin: 0;
    }
    .brand-accent {
      color: #d4af37;
    }

    /* Content */
    .content {
      padding: 36px 36px 28px;
    }
    h1 {
      margin: 0 0 14px;
      font-size: 21px;
      font-weight: 600;
      color: #0b192c;
      letter-spacing: -0.2px;
    }
    p {
      margin: 0 0 18px;
      font-size: 15px;
      color: #475569;
    }

    /* OTP Box */
    .otp-container {
      margin: 28px 0;
      padding: 24px 20px;
      background-color: #f8fafc;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #0b192c;
      border-radius: 8px;
      text-align: center;
    }
    .otp-label {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #64748b;
      margin-bottom: 10px;
    }
    .otp-code {
      font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
      font-size: 34px;
      font-weight: 700;
      letter-spacing: 8px;
      color: #0b192c;
      margin: 0;
      padding-left: 8px; /* Offsets trailing letter-spacing for true centering */
    }
    .expiry-badge {
      display: inline-block;
      margin-top: 14px;
      padding: 4px 12px;
      background-color: #fef3c7;
      color: #92400e;
      font-size: 12px;
      font-weight: 600;
      border-radius: 999px;
    }

    /* Divider */
    .divider {
      height: 1px;
      background-color: #e2e8f0;
      margin: 24px 0 18px;
    }
    .security-note {
      font-size: 13px;
      color: #64748b;
      margin: 0;
    }

    /* Footer */
    .footer {
      padding: 22px 36px;
      background-color: #f8fafc;
      border-top: 1px solid #e2e8f0;
      text-align: center;
      font-size: 12px;
      color: #64748b;
    }
    .footer a {
      color: #0b192c;
      font-weight: 600;
      text-decoration: none;
    }

    /* Mobile Responsiveness */
    @media screen and (max-width: 600px) {
      .wrapper { padding: 16px 10px; }
      .header, .content, .footer { padding-left: 22px !important; padding-right: 22px !important; }
      .otp-code { font-size: 28px !important; letter-spacing: 6px !important; padding-left: 6px !important; }
    }
  </style>
</head>
<body>
  <!-- Hidden preheader text for inbox preview -->
  <div style="display:none; max-height:0px; overflow:hidden;">
    Your verification code is ${otp}. Valid till ${otpExpiresAt}.
  </div>

  <table class="wrapper" role="presentation" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table class="main-card" role="presentation" cellpadding="0" cellspacing="0" border="0">
          <!-- Header -->
          <tr>
            <td class="header">
              <div class="brand-name">The Curve <span class="brand-accent">Africa</span></div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="content">
              <h1>Confirm your email address</h1>
              <p>Hello <strong>${name}</strong>,</p>
              <p>Welcome to <strong>The Curve Africa</strong>. To complete your registration and secure your account, please enter the one-time verification code below:</p>

              <div class="otp-container">
                <div class="otp-label">Verification Code</div>
                <div class="otp-code">${otp}</div>
                <div class="expiry-badge">Expires in 5 minutes</div>
              </div>

              <div class="divider"></div>
              <p class="security-note">If you did not initiate this request, please disregard this email. Your account will not be created without verification.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer">
              <p style="margin: 0 0 6px; font-weight: 600; color: #334155;">The Curve Africa</p>
              <p style="margin: 0;">Need assistance? Contact us at <a href="mailto:info@thecurveafrica.com">info@thecurveafrica.com</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

exports.existingEmailTemplate = (name) =>{
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Sign-up attempt notice | The Curve Africa</title>
  <style>
    /* Reset & Base */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    body {
      margin: 0;
      padding: 0;
      background-color: #eef1f5;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      color: #1e293b;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }

    /* Layout */
    .wrapper {
      width: 100%;
      table-layout: fixed;
      background-color: #eef1f5;
      padding: 40px 16px;
    }
    .main-card {
      background-color: #ffffff;
      margin: 0 auto;
      width: 100%;
      max-width: 560px;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05);
      overflow: hidden;
    }

    /* Brand Header */
    .header {
      background-color: #0b192c;
      padding: 30px 36px;
      text-align: center;
      border-bottom: 3px solid #c59b27;
    }
    .brand-name {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #ffffff;
      text-transform: uppercase;
      text-decoration: none;
      margin: 0;
    }
    .brand-accent {
      color: #d4af37;
    }

    /* Content */
    .content {
      padding: 36px 36px 28px;
    }
    h1 {
      margin: 0 0 14px;
      font-size: 21px;
      font-weight: 600;
      color: #0b192c;
      letter-spacing: -0.2px;
    }
    p {
      margin: 0 0 18px;
      font-size: 15px;
      color: #475569;
    }

    /* Notice Box */
    .notice-box {
      margin: 24px 0;
      padding: 18px 20px;
      background-color: #f8fafc;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #c59b27;
      border-radius: 8px;
    }
    .notice-title {
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #0b192c;
      margin: 0 0 6px;
    }
    .notice-text {
      font-size: 14px;
      color: #475569;
      margin: 0;
    }

    /* Divider */
    .divider {
      height: 1px;
      background-color: #e2e8f0;
      margin: 26px 0 18px;
    }
    .security-note {
      font-size: 13px;
      color: #64748b;
      margin: 0;
    }

    /* Footer */
    .footer {
      padding: 22px 36px;
      background-color: #f8fafc;
      border-top: 1px solid #e2e8f0;
      text-align: center;
      font-size: 12px;
      color: #64748b;
    }
    .footer a {
      color: #0b192c;
      font-weight: 600;
      text-decoration: none;
    }

    /* Mobile Responsiveness */
    @media screen and (max-width: 600px) {
      .wrapper { padding: 16px 10px; }
      .header, .content, .footer { padding-left: 22px !important; padding-right: 22px !important; }
    }
  </style>
</head>
<body>
  <!-- Hidden preheader text for inbox preview -->
  <div style="display:none; max-height:0px; overflow:hidden;">
    Someone tried to create a new account using your email address.
  </div>

  <table class="wrapper" role="presentation" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table class="main-card" role="presentation" cellpadding="0" cellspacing="0" border="0">
          <!-- Header -->
          <tr>
            <td class="header">
              <div class="brand-name">The Curve <span class="brand-accent">Africa</span></div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="content">
              <h1>Account registration attempt</h1>
              <p>Hello <strong>${name}</strong>,</p>
              <p>Someone recently tried to register a new account on <strong>The Curve Africa</strong> using this email address. Because you already have an account with us, no new account was created.</p>

              <div class="notice-box">
                <div class="notice-title">What you should do</div>
                <p class="notice-text">If this was you, simply return to the application and sign in with your existing credentials, or use the password recovery option on the login screen if you've forgotten your password.</p>
              </div>

              <div class="divider"></div>
              <p class="security-note">If you did not attempt to sign up, you can safely ignore this email—your account remains secure and no changes were made.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer">
              <p style="margin: 0 0 6px; font-weight: 600; color: #334155;">AbahPay</p>
              <p style="margin: 0;">Need assistance? Contact us at <a href="mailto:info@thecurveafrica.com">info@abahpay.com</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

exports.forgotPasswordTemplate = (name, otp, otpExpiresAt)=>{
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Verify your account | The Curve Africa</title>
  <style>
    /* Reset & Base */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    body {
      margin: 0;
      padding: 0;
      background-color: #eef1f5;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      color: #1e293b;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }

    /* Layout */
    .wrapper {
      width: 100%;
      table-layout: fixed;
      background-color: #eef1f5;
      padding: 40px 16px;
    }
    .main-card {
      background-color: #ffffff;
      margin: 0 auto;
      width: 100%;
      max-width: 560px;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05);
      overflow: hidden;
    }

    /* Brand Header */
    .header {
      background-color: #0b192c;
      padding: 30px 36px;
      text-align: center;
      border-bottom: 3px solid #c59b27;
    }
    .brand-name {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #ffffff;
      text-transform: uppercase;
      text-decoration: none;
      margin: 0;
    }
    .brand-accent {
      color: #d4af37;
    }

    /* Content */
    .content {
      padding: 36px 36px 28px;
    }
    h1 {
      margin: 0 0 14px;
      font-size: 21px;
      font-weight: 600;
      color: #0b192c;
      letter-spacing: -0.2px;
    }
    p {
      margin: 0 0 18px;
      font-size: 15px;
      color: #475569;
    }

    /* OTP Box */
    .otp-container {
      margin: 28px 0;
      padding: 24px 20px;
      background-color: #f8fafc;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #0b192c;
      border-radius: 8px;
      text-align: center;
    }
    .otp-label {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #64748b;
      margin-bottom: 10px;
    }
    .otp-code {
      font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
      font-size: 34px;
      font-weight: 700;
      letter-spacing: 8px;
      color: #0b192c;
      margin: 0;
      padding-left: 8px; /* Offsets trailing letter-spacing for true centering */
    }
    .expiry-badge {
      display: inline-block;
      margin-top: 14px;
      padding: 4px 12px;
      background-color: #fef3c7;
      color: #92400e;
      font-size: 12px;
      font-weight: 600;
      border-radius: 999px;
    }

    /* Divider */
    .divider {
      height: 1px;
      background-color: #e2e8f0;
      margin: 24px 0 18px;
    }
    .security-note {
      font-size: 13px;
      color: #64748b;
      margin: 0;
    }

    /* Footer */
    .footer {
      padding: 22px 36px;
      background-color: #f8fafc;
      border-top: 1px solid #e2e8f0;
      text-align: center;
      font-size: 12px;
      color: #64748b;
    }
    .footer a {
      color: #0b192c;
      font-weight: 600;
      text-decoration: none;
    }

    /* Mobile Responsiveness */
    @media screen and (max-width: 600px) {
      .wrapper { padding: 16px 10px; }
      .header, .content, .footer { padding-left: 22px !important; padding-right: 22px !important; }
      .otp-code { font-size: 28px !important; letter-spacing: 6px !important; padding-left: 6px !important; }
    }
  </style>
</head>
<body>
  <!-- Hidden preheader text for inbox preview -->
  <div style="display:none; max-height:0px; overflow:hidden;">
    Your verification code is ${otp}. Valid till ${otpExpiresAt}.
  </div>

  <table class="wrapper" role="presentation" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table class="main-card" role="presentation" cellpadding="0" cellspacing="0" border="0">
          <!-- Header -->
          <tr>
            <td class="header">
              <div class="brand-name">The Curve <span class="brand-accent">Africa</span></div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="content">
              <h1>Confirm your email address</h1>
              <p>Hello <strong>${name}</strong>,</p>
              <p>Welcome to <strong>AbahPay</strong>. To Create a new Password and secure your account, please enter the one-time verification code below:</p>

              <div class="otp-container">
                <div class="otp-label">Verification Code</div>
                <div class="otp-code">${otp}</div>
                <div class="expiry-badge">Expires in 5 minutes</div>
              </div>

              <div class="divider"></div>
              <p class="security-note">If you did not initiate this request, please disregard this email. Your account will not be created without verification.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer">
              <p style="margin: 0 0 6px; font-weight: 600; color: #334155;">The Curve Africa</p>
              <p style="margin: 0;">Need assistance? Contact us at <a href="mailto:info@thecurveafrica.com">AbahPay</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

exports.resendOtpTemplate = (name, otp, otpExpiresAt)=>{
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Verify your account | The Curve Africa</title>
  <style>
    /* Reset & Base */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    body {
      margin: 0;
      padding: 0;
      background-color: #eef1f5;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      color: #1e293b;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }

    /* Layout */
    .wrapper {
      width: 100%;
      table-layout: fixed;
      background-color: #eef1f5;
      padding: 40px 16px;
    }
    .main-card {
      background-color: #ffffff;
      margin: 0 auto;
      width: 100%;
      max-width: 560px;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05);
      overflow: hidden;
    }

    /* Brand Header */
    .header {
      background-color: #0b192c;
      padding: 30px 36px;
      text-align: center;
      border-bottom: 3px solid #c59b27;
    }
    .brand-name {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #ffffff;
      text-transform: uppercase;
      text-decoration: none;
      margin: 0;
    }
    .brand-accent {
      color: #d4af37;
    }

    /* Content */
    .content {
      padding: 36px 36px 28px;
    }
    h1 {
      margin: 0 0 14px;
      font-size: 21px;
      font-weight: 600;
      color: #0b192c;
      letter-spacing: -0.2px;
    }
    p {
      margin: 0 0 18px;
      font-size: 15px;
      color: #475569;
    }

    /* OTP Box */
    .otp-container {
      margin: 28px 0;
      padding: 24px 20px;
      background-color: #f8fafc;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #0b192c;
      border-radius: 8px;
      text-align: center;
    }
    .otp-label {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #64748b;
      margin-bottom: 10px;
    }
    .otp-code {
      font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
      font-size: 34px;
      font-weight: 700;
      letter-spacing: 8px;
      color: #0b192c;
      margin: 0;
      padding-left: 8px; /* Offsets trailing letter-spacing for true centering */
    }
    .expiry-badge {
      display: inline-block;
      margin-top: 14px;
      padding: 4px 12px;
      background-color: #fef3c7;
      color: #92400e;
      font-size: 12px;
      font-weight: 600;
      border-radius: 999px;
    }

    /* Divider */
    .divider {
      height: 1px;
      background-color: #e2e8f0;
      margin: 24px 0 18px;
    }
    .security-note {
      font-size: 13px;
      color: #64748b;
      margin: 0;
    }

    /* Footer */
    .footer {
      padding: 22px 36px;
      background-color: #f8fafc;
      border-top: 1px solid #e2e8f0;
      text-align: center;
      font-size: 12px;
      color: #64748b;
    }
    .footer a {
      color: #0b192c;
      font-weight: 600;
      text-decoration: none;
    }

    /* Mobile Responsiveness */
    @media screen and (max-width: 600px) {
      .wrapper { padding: 16px 10px; }
      .header, .content, .footer { padding-left: 22px !important; padding-right: 22px !important; }
      .otp-code { font-size: 28px !important; letter-spacing: 6px !important; padding-left: 6px !important; }
    }
  </style>
</head>
<body>
  <!-- Hidden preheader text for inbox preview -->
  <div style="display:none; max-height:0px; overflow:hidden;">
    Your verification code is ${otp}. Valid till ${otpExpiresAt}.
  </div>

  <table class="wrapper" role="presentation" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table class="main-card" role="presentation" cellpadding="0" cellspacing="0" border="0">
          <!-- Header -->
          <tr>
            <td class="header">
              <div class="brand-name">Abah<span class="brand-accent">Pay</span></div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="content">
              <h1>Confirm your email address</h1>
              <p>Hello <strong>${name}</strong>,</p>
              <p>Welcome to <strong>AbahPay</strong>. You Requested For OTP Resend, please enter the one-time verification code below:</p>

              <div class="otp-container">
                <div class="otp-label">Verification Code</div>
                <div class="otp-code">${otp}</div>
                <div class="expiry-badge">Expires in 5 minutes</div>
              </div>

              <div class="divider"></div>
              <p class="security-note">If you did not initiate this request, please disregard this email. Your account will not be created without verification.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer">
              <p style="margin: 0 0 6px; font-weight: 600; color: #334155;">The Curve Africa</p>
              <p style="margin: 0;">Need assistance? Contact us at <a href="mailto:info@thecurveafrica.com">AbahPay</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}
