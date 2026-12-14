# 🗳️ Digital Voting System

A modern, secure online voting platform with biometric authentication, ML-based OTP verification, and beautiful animated UI.

## ✨ Features

### Security & Authentication
- **12-digit Aadhar Number Verification** - Unique voter identification
- **Biometric Authentication** - Fingerprint, Face Recognition, or Iris Scan options
- **OTP Verification** - Time-based one-time passwords with 2-minute expiry
- **ML-Based Security** - Anomaly detection using Isolation Forest algorithm
- **Encrypted Vote Hash** - Each vote gets a unique, untrackable encrypted identifier

### User Experience
- **Dark/Light Mode Toggle** - Smooth theme switching with animation
- **Responsive Design** - Works on all devices (desktop, tablet, mobile)
- **Smooth Animations** - Page transitions, button effects, confetti celebrations
- **Real-time Validation** - Instant feedback on inputs
- **Multi-step Flow** - Login → OTP → Candidate Selection → Details → Vote → Receipt

### Candidate Features
- **Candidate Photos & Party Symbols** - Visual identification
- **Detailed Profiles** - Age, education, background, achievements, policies
- **Party Information** - Clear party affiliation and branding
- **Achievement Highlights** - Key accomplishments and initiatives
- **Policy Priorities** - Main focus areas and commitments

### Voting Management
- **Vote Receipt** - Encrypted receipt with verification hash
- **One-vote Protection** - Prevents duplicate voting
- **Voter Statistics** - Real-time voting percentage and cast votes
- **Downloadable Receipt** - Print-friendly vote confirmation

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip (Python package manager)
- Modern web browser with JavaScript enabled

### Local Installation

1. **Clone/Extract the project:**
```bash
cd voting_system
```

2. **Create a virtual environment:**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Set up environment variables:**
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. **Run the application:**
```bash
python app.py
```

6. **Access the application:**
```
http://localhost:5000
```

## 🐳 Docker Deployment

### Build Docker Image
```bash
docker build -t voting-system:latest .
```

### Run with Docker
```bash
docker run -p 5000:5000 voting-system:latest
```

## ☁️ Antigravity Deployment

### 1. Install Antigravity CLI
```bash
pip install antigravity-cli
```

### 2. Login to Antigravity
```bash
antigravity login
```

### 3. Deploy the application
```bash
antigravity deploy -f antigravity.yaml
```

### 4. Access your deployment
```
https://your-app-name.antigravity.app
```

### Configuration
Edit `antigravity.yaml` to customize:
- Application name and version
- Port and resource limits
- Environment variables
- Security settings
- Logging configuration

## 📱 Usage Guide

### Step 1: Login with Biometric
1. Enter your 12-digit Aadhar number
2. Select authentication method (Fingerprint, Face, or Iris)
3. Complete biometric scanning simulation

### Step 2: OTP Verification
1. Receive 6-digit OTP
2. Enter OTP within 2 minutes
3. ML security analysis validates your identity

### Step 3: Select Candidate
1. Browse available candidates
2. View candidate cards with party symbols
3. Click to select your preferred candidate
4. Click "View Selected Candidate"

### Step 4: Review Details
1. View complete candidate profile
2. Read background and achievements
3. Review policy priorities
4. Confirm your choice or go back to select another

### Step 5: Cast Vote
1. Click "Cast Your Vote" button
2. Vote is securely recorded
3. Receive encrypted vote receipt

### Step 6: Download Receipt
1. Review your vote receipt
2. Download or print for records
3. Vote hash for verification
4. Return to login for new voting session

## 🎨 Dark Mode

Click the moon/sun icon in the top-right corner to toggle between:
- **Light Mode** 🌙 - Bright, clean interface
- **Dark Mode** ☀️ - Easy on the eyes, professional appearance

Your preference is saved in browser localStorage.

## 🔐 Security Features

### Authentication
- Aadhar number validation against voter registry
- Biometric authentication simulation
- Multi-factor verification (Aadhar + OTP)

### OTP System
- 6-digit random OTP generation
- 2-minute expiration window
- 3-attempt limit before lockout
- ML-based anomaly detection

### Vote Security
- Encrypted vote hash generation
- SHA-256 cryptographic hashing
- Voter anonymity preservation
- Unique verification identifiers

### Session Management
- Server-side session storage
- Secure session tokens
- Automatic timeout after voting
- No vote trace back to voter

## 📊 Testing Credentials

### Demo Voters
```
Aadhar: 123456789012
Aadhar: 987654321098
```

### Test OTP
Any 6-digit number (e.g., 123456)

## 🎯 Candidate Database

The system includes 6 sample candidates:

1. **Rajesh Kumar** - Bharat Janata Party (BJP)
   - Focus: Infrastructure, Education, Healthcare

2. **Priya Singh** - Indian National Congress (INC)
   - Focus: Women Empowerment, Education

3. **Amit Patel** - Aam Aadmi Party (AAP)
   - Focus: Transparency, Anti-corruption

4. **Deepa Malhotra** - Trinamool Congress (TC)
   - Focus: Inclusive Growth, Development

5. **Vikram Reddy** - Telugu Desam Party (TDP)
   - Focus: Technology, Digital Infrastructure

6. **Anjali Sharma** - Shiv Sena (SS)
   - Focus: Heritage, Culture, Education

## 🔧 Configuration

### Environment Variables

```env
# Flask
FLASK_ENV=production
SECRET_KEY=your-secure-key-here

# Security
ML_SECURITY_ENABLED=true
OTP_EXPIRY_MINUTES=2
MAX_OTP_ATTEMPTS=3

# Server
PORT=5000
```

### Customization

#### Add New Candidates
Edit `candidatesDB` in `script.js`:
```javascript
const candidatesDB = [
    {
        id: 7,
        name: 'Your Candidate',
        party: 'Party Name',
        symbol: '🎯',
        age: 40,
        constituency: 'Your City',
        // ... more details
    }
];
```

#### Modify Styling
- Edit `styles.css` for colors, fonts, layout
- Dark mode colors defined in `body.dark-mode` CSS rules
- Animations customizable in `@keyframes` sections

#### Change OTP Timing
- Edit `startOTPTimer()` in `script.js`
- Modify `OTP_EXPIRY_MINUTES` in `.env`

## 📈 API Endpoints

### Authentication
- `POST /api/validate-aadhar` - Validate Aadhar and send OTP
- `POST /api/verify-otp` - Verify OTP token
- `POST /api/resend-otp` - Resend OTP

### Voting
- `GET /api/candidates` - Get candidate list
- `POST /api/cast-vote` - Submit vote
- `GET /api/vote-stats` - Get voting statistics

### System
- `GET /api/health` - Health check endpoint

## 🛠️ Development

### Project Structure
```
voting_system/
├── index.html          # Main voting interface
├── styles.css          # All styling and animations
├── script.js           # Frontend logic and interactions
├── app.py              # Flask backend server
├── requirements.txt    # Python dependencies
├── Dockerfile          # Docker configuration
├── antigravity.yaml    # Antigravity deployment config
├── .env.example        # Environment variables template
└── README.md           # This file
```

### Running in Development Mode
```bash
export FLASK_ENV=development
python app.py
```

Then open `http://localhost:5000`

### Performance Optimization

**Frontend:**
- CSS animations use GPU acceleration
- Lazy loading of candidate images
- Debounced OTP input handling
- Efficient DOM manipulation

**Backend:**
- In-memory session storage for speed
- Efficient vote hashing
- ML model caching
- Minimal database queries

## 🚨 Known Limitations

1. **Demo Mode** - Uses simulated biometric scanning
2. **In-Memory Database** - Data resets on server restart
3. **Local OTP** - OTP sent to console, not real SMS
4. **Single Server** - No load balancing for high traffic

## 📝 Future Enhancements

- [ ] Real Aadhar API integration
- [ ] Actual SMS OTP delivery
- [ ] Real biometric device support
- [ ] PostgreSQL database integration
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Blockchain vote verification
- [ ] WhatsApp voter notifications
- [ ] Real-time vote counting display
- [ ] Accessibility improvements (WCAG 2.1)

## 🤝 Contributing

To improve this project:
1. Test thoroughly on different devices
2. Submit bug reports with steps to reproduce
3. Suggest new features or improvements
4. Help with code optimization
5. Improve documentation

## 📞 Support

- **Issues:** Check existing GitHub issues
- **Email:** support@votingsystem.local
- **Documentation:** Check README and inline code comments

## 📄 License

This project is released under the MIT License. See LICENSE file for details.

## ⚠️ Disclaimer

This is a **demo/prototype** system for educational and demonstration purposes only. 

**For actual government elections:**
- Requires extensive security audits
- Must comply with electoral commission regulations
- Needs certified biometric systems
- Requires blockchain or multi-server verification
- Must have disaster recovery plans
- Needs professional penetration testing
- Requires proper legal framework

## 🎓 Educational Use

This system demonstrates:
- Secure authentication mechanisms
- OTP generation and verification
- ML-based security analysis
- Responsive web design
- Backend API development
- User experience best practices
- Data encryption techniques

## 🏆 Credits

- Built with Flask, Python, HTML5, CSS3, JavaScript
- UI animations inspired by modern web applications
- Security practices from OWASP guidelines
- ML security analysis using scikit-learn

---

**Happy Voting! 🗳️**

Last Updated: 2024
Version: 1.0.0
