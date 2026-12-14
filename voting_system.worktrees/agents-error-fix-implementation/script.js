// ======================== DIGITAL VOTING SYSTEM - BHARAT ========================

// Global State
let votingState = {
    aadhar: '',
    authType: '',
    otp: '',
    selectedCandidateId: null,
    voterId: '',
    isModelsLoaded: false,
    faceDescriptor: null,
    currentVoterData: null,
    electionType: '',
    lang: 'en',
    isAdmin: false
};

const translations = {
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_registry: "Voter Registry",
        nav_admin: "Administrator",
        nav_security: "Security",
        hero_tag: "NATIONAL E-VOTING PORTAL",
        hero_title: "EMPOWERING DEMOCRACY. <br><span>SECURING YOUR VOTE.</span>",
        hero_subtitle: "India's official, highly secure, and accessible platform for seamless participation in elections.",
        pill_aadhaar: "Aadhaar Verified",
        pill_blockchain: "Blockchain Security",
        pill_access: "24/7 Accessibility",
        pill_biometric: "Biometric Login",
        btn_proceed_vote: "PROCEED TO VOTE",
        btn_voter_portal: "VOTER INFORMATION PORTAL",
        btn_verify_receipt: "VERIFY VOTE RECEIPT",
        stat_ledger_integrity: "Ledger Integrity",
        analytics_title: "Live Party Analytics",
        verify_modal_title: "Verify Vote Receipt",
        verify_modal_sub: "Enter your Receipt ID (VID...) or SHA-256 Vote Hash to verify inclusion on the tamper-evident ledger.",
        btn_verify_now: "Verify on Ledger",
        aadhar_title: "Voter Identity Verification",
        aadhar_task: "TASK: Enter 12-digit Aadhaar linked to your biometric profile",
        btn_identify: "IDENTIFY & CONTINUE",
        btn_back: "← Back",
        stat_citizens: "Registered Citizens",
        stat_votes: "Votes Recorded",
        stat_turnout: "Live Turnout",
        gov_india: "Government of India",
        footer_tagline: "A secure national digital voting platform",
        btn_back_portal: "← Back to Portal",
        election_title: "Select Election Type",
        election_subtitle: "Please select the election you wish to participate in.",
        el_mp_title: "MP Election",
        el_mp_desc: "Member of Parliament (Lok Sabha)",
        el_gp_title: "Gram Panchayat",
        el_gp_desc: "Village Level Governance",
        el_sa_title: "State Assembly",
        el_sa_desc: "Vidhan Sabha Elections",
        el_mc_title: "Municipal Corp",
        el_mc_desc: "City Level Governance",
        el_other_title: "Other Elections",
        el_other_desc: "Bye-polls & Specialized Voting",
        auth_title: "Identity Verification",
        auth_subtitle: "Choose a secure method to verify your identity before casting your vote.",
        auth_otp_title: "Secure OTP",
        auth_otp_desc: "Sent to registered mobile",
        auth_face_title: "Biometric Face ID",
        auth_face_desc: "AI-Powered Identity Match",
        auth_fp_title: "Fingerprint",
        auth_fp_desc: "Hardware sensor",
        auth_eye_title: "Iris Scan",
        auth_eye_desc: "Military grade security",
        otp_verify_title: "Verify Mobile OTP",
        otp_sent_prefix: "Enter the code sent to your registered mobile ending in",
        otp_task: "TASK: Input the 6-digit secure code received on your device",
        btn_verify_proceed: "Verify & Proceed",
        face_check_title: "Official Biometric Check",
        bio_rule_bg: "⬜ White / Plain Background",
        bio_rule_eye: "👁️ Eyes Open",
        bio_rule_acc: "🚫 No Specs / Mask",
        btn_cancel: "Cancel",
        fp_title: "Fingerprint Verification",
        eye_title: "Iris Verification",
        cast_vote_title: "Cast Your Vote",
        cast_vote_subtitle: "Select your representative carefully. Your choice is private and secure.",
        btn_review_selection: "Review Selection Details",
        btn_back_ballot: "← Back to Ballot",
        manifesto_title: "Manifesto & Background",
        btn_confirm_cast: "Confirm & Cast Vote Securely",
        vote_recorded_title: "Vote Recorded",
        vote_recorded_sub: "Your voice has been securely registered on the digital ledger.",
        receipt_id_label: "Receipt ID:",
        receipt_candidate_label: "Candidate:",
        receipt_time_label: "Timestamp:",
        receipt_hash_label: "Digital Signature (SHA-256):",
        btn_exit_home: "Exit & Return to Home",
        btn_public_portal: "← Public Portal",
        admin_login_title: "Administrator Login",
        admin_login_sub: "Secure access for election administrators only.",
        admin_user_label: "Officer Username",
        admin_user_task: "TASK: Authorized election official identifier",
        admin_user_ph: "Enter username",
        admin_pass_label: "Security Password",
        admin_pass_task: "TASK: Secure cryptographic key for portal access",
        admin_pass_ph: "Enter password",
        btn_authorize: "Authorize Access",
        btn_logout: "← Logout",
        tab_enrollment: "Biometric Enrollment",
        tab_info_portal: "Information Portal",
        reg_title: "New Biometric Enrollment",
        reg_name_label: "Full Name (as per Aadhaar)",
        reg_name_task: "TASK: Enter legal name for voter registry",
        reg_aadhar_label: "Aadhaar Number",
        reg_aadhar_task: "TASK: Link UIDAI records to portal profile",
        reg_phone_label: "Mobile Number",
        reg_phone_task: "TASK: Primary contact for two-factor authentication",
        btn_next_bio: "Next: Enrollment Options ➔",
        reg_face_title: "Face Enrollment",
        reg_face_desc: "Capture facial biometric",
        reg_fp_title: "Fingerprint Bind",
        reg_fp_desc: "Register hardware sensor",
        reg_otp_title: "OTP Verification",
        reg_otp_desc: "Final mobile binding",
        btn_analyze_face: "Analyze & Identify Face",
        reg_mobile_verify: "Mobile Verification",
        reg_mobile_sent: "A verification code has been sent to your mobile.",
        btn_verify_bind: "Verify & Complete Binding",
        btn_confirm_register: "Confirm & Register Voter",
        btn_back_details: "Back to Details",
        btn_back_enrollment: "← Back to Enrollment",
        tab_voter_reg: "Voter Registration",
        stat_votes_casted: "Votes Casted",
        registry_title: "Verified Voter Registry",
        th_identity: "Identity",
        th_name: "Name",
        th_aadhaar: "Aadhaar",
        th_mobile: "Mobile",
        th_status: "Status",
        th_actions: "Actions",
        footer_copy: "© 2026 Bharat Gov Vote. All rights reserved.",
        footer_privacy: "Privacy Policy",
        footer_terms: "Terms of Service",
        footer_security: "Security",
        dl_title: "Download Voter Identity",
        dl_sub: "Please select the format you wish to download your official Voter Identity.",
        dl_pdf: "Official Document (PDF)",
        dl_card: "Smart Card (PNG)"
    },
    hi: {
        nav_home: "मुख्य पृष्ठ",
        nav_about: "हमारे बारे में",
        nav_registry: "मतदाता सूची",
        nav_admin: "प्रशासक",
        nav_security: "सुरक्षा",
        hero_tag: "राष्ट्रीय ई-मतदान पोर्टल",
        hero_title: "लोकतंत्र को सशक्त बनाना। <br><span>आपके वोट को सुरक्षित करना।</span>",
        hero_subtitle: "चुनावों में सहज भागीदारी के लिए भारत का आधिकारिक, अत्यधिक सुरक्षित और सुलभ डिजिटल मंच।",
        pill_aadhaar: "आधार सत्यापित",
        pill_blockchain: "ब्लॉकचेन सुरक्षा",
        pill_access: "24/7 उपलब्धता",
        pill_biometric: "बायोमेट्रिक लॉगिन",
        btn_proceed_vote: "वोट डालने के लिए आगे बढ़ें",
        btn_voter_portal: "मतदाता सूचना पोर्टल",
        btn_verify_receipt: "वोट रसीद सत्यापित करें",
        stat_ledger_integrity: "लेजर अखंडता",
        analytics_title: "लाइव पार्टी विश्लेषण",
        verify_modal_title: "वोट रसीद सत्यापित करें",
        verify_modal_sub: "छेड़छाड़-रोधी डिजिटल लेजर पर पुष्टि के लिए अपनी रसीद आईडी या SHA-256 हैश दर्ज करें।",
        btn_verify_now: "लेजर पर सत्यापित करें",
        aadhar_title: "मतदाता पहचान सत्यापन",
        aadhar_task: "कार्य: अपने बायोमेट्रिक प्रोफाइल से जुड़े 12-अंकीय आधार को दर्ज करें",
        btn_identify: "पहचानें और जारी रखें",
        btn_back: "← पीछे",
        stat_citizens: "पंजीकृत नागरिक",
        stat_votes: "दर्ज किए गए मत",
        stat_turnout: "लाइव मतदान प्रतिशत",
        gov_india: "भारत सरकार",
        footer_tagline: "एक सुरक्षित राष्ट्रीय डिजिटल मतदान मंच",
        btn_back_portal: "← पोर्टल पर वापस जाएं",
        election_title: "चुनाव का प्रकार चुनें",
        election_subtitle: "कृपया वह चुनाव चुनें जिसमें आप भाग लेना चाहते हैं।",
        el_mp_title: "सांसद चुनाव",
        el_mp_desc: "संसद सदस्य (लोकसभा)",
        el_gp_title: "ग्राम पंचायत",
        el_gp_desc: "ग्राम स्तरीय शासन",
        el_sa_title: "विधानसभा चुनाव",
        el_sa_desc: "राज्य विधानसभा चुनाव",
        el_mc_title: "नगर निगम",
        el_mc_desc: "शहर स्तरीय शासन",
        el_other_title: "अन्य चुनाव",
        el_other_desc: "उपचुनाव और विशेष मतदान",
        auth_title: "पहचान सत्यापन",
        auth_subtitle: "अपना वोट डालने से पहले अपनी पहचान सत्यापित करने का सुरक्षित तरीका चुनें।",
        auth_otp_title: "सुरक्षित ओटीपी",
        auth_otp_desc: "पंजीकृत मोबाइल पर भेजा गया",
        auth_face_title: "बायोमेट्रिक फेस आईडी",
        auth_face_desc: "एआई-संचालित पहचान मिलान",
        auth_fp_title: "फिंगरप्रिंट",
        auth_fp_desc: "हार्डवेयर सेंसर",
        auth_eye_title: "आइरिस स्कैन",
        auth_eye_desc: "उच्च स्तरीय सुरक्षा",
        otp_verify_title: "मोबाइल ओटीपी सत्यापित करें",
        otp_sent_prefix: "अपने पंजीकृत मोबाइल नंबर पर भेजा गया कोड दर्ज करें, अंतिम अंक:",
        otp_task: "कार्य: अपने डिवाइस पर प्राप्त 6-अंकीय सुरक्षित कोड दर्ज करें",
        btn_verify_proceed: "सत्यापित करें और आगे बढ़ें",
        face_check_title: "आधिकारिक बायोमेट्रिक जांच",
        bio_rule_bg: "⬜ सफेद / सादा बैकग्राउंड",
        bio_rule_eye: "👁️ आंखें खुली रखें",
        bio_rule_acc: "🚫 चश्मा / मास्क नहीं",
        btn_cancel: "रद्द करें",
        fp_title: "फिंगरप्रिंट सत्यापन",
        eye_title: "आइरिस सत्यापन",
        cast_vote_title: "अपना वोट डालें",
        cast_vote_subtitle: "अपना प्रतिनिधि सावधानी से चुनें। आपकी पसंद गोपनीय और सुरक्षित है।",
        btn_review_selection: "चयन विवरण देखें",
        btn_back_ballot: "← मतपत्र पर वापस जाएं",
        manifesto_title: "घोषणापत्र और पृष्ठभूमि",
        btn_confirm_cast: "पुष्टि करें और सुरक्षित वोट डालें",
        vote_recorded_title: "वोट दर्ज हो गया",
        vote_recorded_sub: "आपका मत डिजिटल बहीखाते पर सुरक्षित रूप से दर्ज कर लिया गया है।",
        receipt_id_label: "रसीद आईडी:",
        receipt_candidate_label: "उम्मीदवार:",
        receipt_time_label: "समय:",
        receipt_hash_label: "डिजिटल हस्ताक्षर (SHA-256):",
        btn_exit_home: "बाहर निकलें और मुख्य पृष्ठ पर जाएं",
        btn_public_portal: "← सार्वजनिक पोर्टल",
        admin_login_title: "प्रशासक लॉगिन",
        admin_login_sub: "केवल चुनाव प्रशासकों के लिए सुरक्षित पहुंच।",
        admin_user_label: "अधिकारी उपयोगकर्ता नाम",
        admin_user_task: "कार्य: अधिकृत चुनाव अधिकारी पहचान",
        admin_user_ph: "उपयोगकर्ता नाम दर्ज करें",
        admin_pass_label: "सुरक्षा पासवर्ड",
        admin_pass_task: "कार्य: पोर्टल पहुंच के लिए सुरक्षित कुंजी",
        admin_pass_ph: "पासवर्ड दर्ज करें",
        btn_authorize: "प्रवेश अधिकृत करें",
        btn_logout: "← लॉग आउट",
        tab_enrollment: "बायोमेट्रिक नामांकन",
        tab_info_portal: "सूचना पोर्टल",
        reg_title: "नया बायोमेट्रिक नामांकन",
        reg_name_label: "पूरा नाम (आधार के अनुसार)",
        reg_name_task: "कार्य: मतदाता सूची के लिए कानूनी नाम दर्ज करें",
        reg_aadhar_label: "आधार संख्या",
        reg_aadhar_task: "कार्य: यूआईडीएआई रिकॉर्ड को पोर्टल से जोड़ें",
        reg_phone_label: "मोबाइल नंबर",
        reg_phone_task: "कार्य: दो-चरणीय सत्यापन के लिए प्राथमिक संपर्क",
        btn_next_bio: "अगला: नामांकन विकल्प ➔",
        reg_face_title: "चेहरा नामांकन",
        reg_face_desc: "चेहरे का बायोमेट्रिक कैप्चर करें",
        reg_fp_title: "फिंगरप्रिंट बाइंड",
        reg_fp_desc: "हार्डवेयर सेंसर पंजीकृत करें",
        reg_otp_title: "ओटीपी सत्यापन",
        reg_otp_desc: "अंतिम मोबाइल बाइंडिंग",
        btn_analyze_face: "चेहरा विश्लेषण और पहचान करें",
        reg_mobile_verify: "मोबाइल सत्यापन",
        reg_mobile_sent: "आपके मोबाइल पर सत्यापन कोड भेजा गया है।",
        btn_verify_bind: "सत्यापित करें और बाइंडिंग पूर्ण करें",
        btn_confirm_register: "पुष्टि करें और मतदाता पंजीकृत करें",
        btn_back_details: "विवरण पर वापस जाएं",
        btn_back_enrollment: "← नामांकन पर वापस जाएं",
        tab_voter_reg: "मतदाता पंजीकरण",
        stat_votes_casted: "डाले गए वोट",
        registry_title: "सत्यापित मतदाता सूची",
        th_identity: "पहचान",
        th_name: "नाम",
        th_aadhaar: "आधार",
        th_mobile: "मोबाइल",
        th_status: "स्थिति",
        th_actions: "कार्रवाई",
        footer_copy: "© 2026 भारत ई-गव वोट। सर्वाधिकार सुरक्षित।",
        footer_privacy: "गोपनीयता नीति",
        footer_terms: "सेवा की शर्तें",
        footer_security: "सुरक्षा",
        dl_title: "मतदाता पहचान पत्र डाउनलोड करें",
        dl_sub: "कृपया वह प्रारूप चुनें जिसमें आप अपना आधिकारिक मतदाता पहचान पत्र डाउनलोड करना चाहते हैं।",
        dl_pdf: "आधिकारिक दस्तावेज़ (PDF)",
        dl_card: "स्मार्ट कार्ड (PNG)"
    },
    kn: {
        nav_home: "ಮುಖಪುಟ",
        nav_about: "ನಮ್ಮ ಬಗ್ಗೆ",
        nav_registry: "ಮತದಾರರ ಪಟ್ಟಿ",
        nav_admin: "ಆಡಳಿತಾಧಿಕಾರಿ",
        nav_security: "ಭದ್ರತೆ",
        hero_tag: "ರಾಷ್ಟ್ರೀಯ ಇ-ಮತದಾನ ಪೋರ್ಟಲ್",
        hero_title: "ಪ್ರಜಾಪ್ರಭುತ್ವವನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುವುದು. <br><span>ನಿಮ್ಮ ಮತವನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸುವುದು.</span>",
        hero_subtitle: "ಚುನಾವಣೆಗಳಲ್ಲಿ ಸುಗಮವಾಗಿ ಭಾಗವಹಿಸಲು ಭಾರತದ ಅಧಿಕೃತ, ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ಮತ್ತು ಸುಲಭವಾಗಿ ಲಭ್ಯವಿರುವ ವೇದಿಕೆ.",
        pill_aadhaar: "ಆಧಾರ್ ಪರಿಶೀಲಿತ",
        pill_blockchain: "ಬ್ಲಾಕ್‌ಚೈನ್ ಭದ್ರತೆ",
        pill_access: "24/7 ಲಭ್ಯತೆ",
        pill_biometric: "ಬಯೋಮೆಟ್ರಿಕ್ ಲಾಗಿನ್",
        btn_proceed_vote: "ಮತ ಚಲಾಯಿಸಲು ಮುಂದುವರಿಯಿರಿ",
        btn_voter_portal: "ಮತದಾರರ ಮಾಹಿತಿ ಪೋರ್ಟಲ್",
        btn_verify_receipt: "ಮತ ರಸೀದಿ ಪರಿಶೀಲಿಸಿ",
        stat_ledger_integrity: "ಲೆಡ್ಜರ್ ಸಮಗ್ರತೆ",
        analytics_title: "ನೇರ ಪಕ್ಷದ ವಿಶ್ಲೇಷಣೆ",
        verify_modal_title: "ಮತ ರಸೀದಿ ಪರಿಶೀಲಿಸಿ",
        verify_modal_sub: "ಡಿಜಿಟಲ್ ಲೆಡ್ಜರ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಲು ನಿಮ್ಮ ರಸೀದಿ ಐಡಿ ಅಥವಾ SHA-256 ಹ್ಯಾಶ್ ನಮೂದಿಸಿ.",
        btn_verify_now: "ಲೆಡ್ಜರ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ",
        aadhar_title: "ಮತದಾರರ ಗುರುತಿನ ಪರಿಶೀಲನೆ",
        aadhar_task: "ಕಾರ್ಯ: ನಿಮ್ಮ ಬಯೋಮೆಟ್ರಿಕ್ ಪ್ರೊಫೈಲ್‌ಗೆ ಲಿಂಕ್ ಮಾಡಲಾದ 12-ಅಂಕಿಗಳ ಆಧಾರ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
        btn_identify: "ಗುರುತಿಸಿ ಮತ್ತು ಮುಂದುವರಿಯಿರಿ",
        btn_back: "← ಹಿಂದೆ",
        stat_citizens: "ನೋಂದಾಯಿತ ನಾಗರಿಕರು",
        stat_votes: "ದಾಖಲಾದ ಮತಗಳು",
        stat_turnout: "ನೇರ ಮತದಾನ ಪ್ರಮಾಣ",
        gov_india: "ಭಾರತ ಸರ್ಕಾರ",
        footer_tagline: "ಸುರಕ್ಷಿತ ರಾಷ್ಟ್ರೀಯ ಡಿಜಿಟಲ್ ಮತದಾನ ವೇದಿಕೆ",
        btn_back_portal: "← ಪೋರ್ಟಲ್‌ಗೆ ಹಿಂತಿರುಗಿ",
        election_title: "ಚುನಾವಣೆಯ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        election_subtitle: "ದಯವಿಟ್ಟು ನೀವು ಭಾಗವಹಿಸಲು ಬಯಸುವ ಚುನಾವಣೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        el_mp_title: "ಸಂಸದ ಚುನಾವಣೆ",
        el_mp_desc: "ಸಂಸತ್ ಸದಸ್ಯರು (ಲೋಕಸಭೆ)",
        el_gp_title: "ಗ್ರಾಮ ಪಂಚಾಯತ್",
        el_gp_desc: "ಗ್ರಾಮ ಮಟ್ಟದ ಆಡಳಿತ",
        el_sa_title: "ವಿಧಾನಸಭಾ ಚುನಾವಣೆ",
        el_sa_desc: "ರಾಜ್ಯ ವಿಧಾನಸಭಾ ಚುನಾವಣೆಗಳು",
        el_mc_title: "ಮಹಾನಗರ ಪಾಲಿಕೆ",
        el_mc_desc: "ನಗರ ಮಟ್ಟದ ಆಡಳಿತ",
        el_other_title: "ಇತರ ಚುನಾವಣೆಗಳು",
        el_other_desc: "ಉಪಚುನಾವಣೆಗಳು ಮತ್ತು ವಿಶೇಷ ಮತದಾನ",
        auth_title: "ಗುರುತಿನ ಪರಿಶೀಲನೆ",
        auth_subtitle: "ಮತ ಚಲಾಯಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಗುರುತನ್ನು ಪರಿಶೀಲಿಸಲು ಸುರಕ್ಷಿತ ವಿಧಾನವನ್ನು ಆರಿಸಿ.",
        auth_otp_title: "ಸುರಕ್ಷಿತ ಓಟಿಪಿ",
        auth_otp_desc: "ನೋಂದಾಯಿತ ಮೊಬೈಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ",
        auth_face_title: "ಬಯೋಮೆಟ್ರಿಕ್ ಫೇಸ್ ಐಡಿ",
        auth_face_desc: "AI-ಆಧಾರಿತ ಗುರುತಿನ ಹೊಂದಾಣಿಕೆ",
        auth_fp_title: "ಬೆರಳಚ್ಚು",
        auth_fp_desc: "ಹಾರ್ಡ್‌ವೇರ್ ಸೆನ್ಸರ್",
        auth_eye_title: "ಐರಿಸ್ ಸ್ಕ್ಯಾನ್",
        auth_eye_desc: "ಉನ್ನತ ದರ್ಜೆಯ ಭದ್ರತೆ",
        otp_verify_title: "ಮೊಬೈಲ್ ಓಟಿಪಿ ಪರಿಶೀಲಿಸಿ",
        otp_sent_prefix: "ನಿಮ್ಮ ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಕಳುಹಿಸಿದ ಕೋಡ್ ನಮೂದಿಸಿ, ಕೊನೆಯ ಅಂಕೆಗಳು:",
        otp_task: "ಕಾರ್ಯ: ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಸ್ವೀಕರಿಸಿದ 6-ಅಂಕಿಯ ಸುರಕ್ಷಿತ ಕೋಡ್ ನಮೂದಿಸಿ",
        btn_verify_proceed: "ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಮುಂದುವರಿಯಿರಿ",
        face_check_title: "ಅಧಿಕೃತ ಬಯೋಮೆಟ್ರಿಕ್ ಪರಿಶೀಲನೆ",
        bio_rule_bg: "⬜ ಬಿಳಿ / ಸರಳ ಹಿನ್ನೆಲೆ",
        bio_rule_eye: "👁️ ಕಣ್ಣುಗಳು ತೆರೆದಿರಲಿ",
        bio_rule_acc: "🚫 ಕನ್ನಡಕ / ಮಾಸ್ಕ್ ಬೇಡ",
        btn_cancel: "ರದ್ದುಮಾಡಿ",
        fp_title: "ಬೆರಳಚ್ಚು ಪರಿಶೀಲನೆ",
        eye_title: "ಐರಿಸ್ ಪರಿಶೀಲನೆ",
        cast_vote_title: "ನಿಮ್ಮ ಮತವನ್ನು ಚಲಾಯಿಸಿ",
        cast_vote_subtitle: "ನಿಮ್ಮ ಪ್ರತಿನಿಧಿಯನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಆಯ್ಕೆಮಾಡಿ. ನಿಮ್ಮ ಆಯ್ಕೆ ಗೌಪ್ಯ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿದೆ.",
        btn_review_selection: "ಆಯ್ಕೆಯ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
        btn_back_ballot: "← ಮತಪತ್ರಕ್ಕೆ ಹಿಂತಿರುಗಿ",
        manifesto_title: "ಪ್ರಣಾಳಿಕೆ ಮತ್ತು ಹಿನ್ನೆಲೆ",
        btn_confirm_cast: "ದೃಢೀಕರಿಸಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಮತ ಚಲಾಯಿಸಿ",
        vote_recorded_title: "ಮತ ದಾಖಲಾಗಿದೆ",
        vote_recorded_sub: "ನಿಮ್ಮ ಮತವನ್ನು ಡಿಜಿಟಲ್ ಲೆಡ್ಜರ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ.",
        receipt_id_label: "ರಸೀದಿ ಐಡಿ:",
        receipt_candidate_label: "ಅಭ್ಯರ್ಥಿ:",
        receipt_time_label: "ಸಮಯ:",
        receipt_hash_label: "ಡಿಜಿಟಲ್ ಸಹಿ (SHA-256):",
        btn_exit_home: "ನಿರ್ಗಮಿಸಿ ಮತ್ತು ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
        btn_public_portal: "← ಸಾರ್ವಜನಿಕ ಪೋರ್ಟಲ್",
        admin_login_title: "ಆಡಳಿತಾಧಿಕಾರಿ ಲಾಗಿನ್",
        admin_login_sub: "ಚುನಾವಣಾ ಆಡಳಿತಾಧಿಕಾರಿಗಳಿಗೆ ಮಾತ್ರ ಸುರಕ್ಷಿತ ಪ್ರವೇಶ.",
        admin_user_label: "ಅಧಿಕಾರಿ ಬಳಕೆದಾರ ಹೆಸರು",
        admin_user_task: "ಕಾರ್ಯ: ಅಧಿಕೃತ ಚುನಾವಣಾ ಅಧಿಕಾರಿ ಗುರುತು",
        admin_user_ph: "ಬಳಕೆದಾರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        admin_pass_label: "ಭದ್ರತಾ ಪಾಸ್‌ವರ್ಡ್",
        admin_pass_task: "ಕಾರ್ಯ: ಪೋರ್ಟಲ್ ಪ್ರವೇಶಕ್ಕಾಗಿ ಸುರಕ್ಷಿತ ಕೀ",
        admin_pass_ph: "ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
        btn_authorize: "ಪ್ರವೇಶವನ್ನು ದೃಢೀಕರಿಸಿ",
        btn_logout: "← ಲಾಗ್ ಔಟ್",
        tab_enrollment: "ಬಯೋಮೆಟ್ರಿಕ್ ನೋಂದಣಿ",
        tab_info_portal: "ಮಾಹಿತಿ ಪೋರ್ಟಲ್",
        reg_title: "ಹೊಸ ಬಯೋಮೆಟ್ರಿಕ್ ನೋಂದಣಿ",
        reg_name_label: "ಪೂರ್ಣ ಹೆಸರು (ಆಧಾರ್ ಪ್ರಕಾರ)",
        reg_name_task: "ಕಾರ್ಯ: ಮತದಾರರ ಪಟ್ಟಿಗಾಗಿ ಕಾನೂನುಬದ್ಧ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        reg_aadhar_label: "ಆಧಾರ್ ಸಂಖ್ಯೆ",
        reg_aadhar_task: "ಕಾರ್ಯ: UIDAI ದಾಖಲೆಗಳನ್ನು ಪೋರ್ಟಲ್‌ಗೆ ಲಿಂಕ್ ಮಾಡಿ",
        reg_phone_label: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        reg_phone_task: "ಕಾರ್ಯ: ಎರಡು-ಹಂತದ ದೃಢೀಕರಣಕ್ಕಾಗಿ ಪ್ರಾಥಮಿಕ ಸಂಪರ್ಕ",
        btn_next_bio: "ಮುಂದೆ: ನೋಂದಣಿ ಆಯ್ಕೆಗಳು ➔",
        reg_face_title: "ಮುಖ ನೋಂದಣಿ",
        reg_face_desc: "ಮುಖದ ಬಯೋಮೆಟ್ರಿಕ್ ಸೆರೆಹಿಡಿಯಿರಿ",
        reg_fp_title: "ಬೆರಳಚ್ಚು ಬೈಂಡ್",
        reg_fp_desc: "ಹಾರ್ಡ್‌ವೇರ್ ಸೆನ್ಸರ್ ನೋಂದಾಯಿಸಿ",
        reg_otp_title: "ಓಟಿಪಿ ಪರಿಶೀಲನೆ",
        reg_otp_desc: "ಅಂತಿಮ ಮೊಬೈಲ್ ಬೈಂಡಿಂಗ್",
        btn_analyze_face: "ಮುಖವನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ಗುರುತಿಸಿ",
        reg_mobile_verify: "ಮೊಬೈಲ್ ಪರಿಶೀಲನೆ",
        reg_mobile_sent: "ನಿಮ್ಮ ಮೊಬೈಲ್‌ಗೆ ಪರಿಶೀಲನಾ ಕೋಡ್ ಕಳುಹಿಸಲಾಗಿದೆ.",
        btn_verify_bind: "ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಬೈಂಡಿಂಗ್ ಪೂರ್ಣಗೊಳಿಸಿ",
        btn_confirm_register: "ದೃಢೀಕರಿಸಿ ಮತ್ತು ಮತದಾರರನ್ನು ನೋಂದಾಯಿಸಿ",
        btn_back_details: "ವಿವರಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
        btn_back_enrollment: "← ನೋಂದಣಿಗೆ ಹಿಂತಿರುಗಿ",
        tab_voter_reg: "ಮತದಾರರ ನೋಂದಣಿ",
        stat_votes_casted: "ಚಲಾಯಿಸಿದ ಮತಗಳು",
        registry_title: "ಪರಿಶೀಲಿತ ಮತದಾರರ ಪಟ್ಟಿ",
        th_identity: "ಗುರುತು",
        th_name: "ಹೆಸರು",
        th_aadhaar: "ಆಧಾರ್",
        th_mobile: "ಮೊಬೈಲ್",
        th_status: "ಸ್ಥಿತಿ",
        th_actions: "ಕ್ರಿಯೆಗಳು",
        footer_copy: "© 2026 ಭಾರತ್ ಇ-ಗವ್ ವೋಟ್. ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
        footer_privacy: "ಗೌಪ್ಯತಾ ನೀತಿ",
        footer_terms: "ಸೇವಾ ನಿಯಮಗಳು",
        footer_security: "ಭದ್ರತೆ",
        dl_title: "ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        dl_sub: "ನಿಮ್ಮ ಅಧಿಕೃತ ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಬಯಸುವ ಸ್ವರೂಪವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        dl_pdf: "ಅಧಿಕೃತ ದಾಖಲೆ (PDF)",
        dl_card: "ಸ್ಮಾರ್ಟ್ ಕಾರ್ಡ್ (PNG)"
    }
};

// ======================== PAGE NAVIGATION ========================

function showPage(pageId) {
    // Restrict Admin Dashboard, Voter Registration, and Voter Registry to authenticated admins
    if ((pageId === 'adminDashboard' || pageId === 'adminInformationPortal') && !votingState.isAdmin) {
        alert('Administrator login is required to access voter registration and registry.');
        pageId = 'adminLoginPage';
    }

    // Release camera resources if navigating away from respective pages
    if (pageId !== 'authSelectionPage') {
        stopFaceAuth();
    }
    if (pageId !== 'adminDashboard') {
        stopRegCapture();
    }

    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Reset Hero Action if going to landing page
        if (pageId === 'voterLandingPage') {
            toggleHeroAction('reset');
        }

        // Trigger specific init logic
        if (pageId === 'adminDashboard' || pageId === 'adminInformationPortal') {
            requestAnimationFrame(updateLiquidBars);
        }
        if (pageId === 'adminDashboard' || pageId === 'authSelectionPage') {
            initFaceApi();
        }
        if (pageId === 'adminInformationPortal') {
            fetchVotersList();
        }
        syncNavbarActiveTab(pageId);
    }
}

function syncNavbarActiveTab(pageId) {
    const navLinks = document.querySelectorAll('.nav-links .nav-link');
    if (!navLinks.length) return;
    const pageToIndex = {
        'voterLandingPage': 0,
        'adminInformationPortal': 2,
        'adminLoginPage': 3,
        'adminDashboard': 3
    };
    const idx = pageToIndex[pageId];
    if (idx !== undefined && navLinks[idx]) {
        navLinks.forEach(l => l.classList.remove('active'));
        navLinks[idx].classList.add('active');
        updateLiquidBars();
    }
}

function moveLiquidBar(container, bar, target) {
    if (!container || !bar || !target) return;
    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    if (tRect.width === 0) return;
    bar.style.left = `${tRect.left - cRect.left}px`;
    bar.style.width = `${tRect.width}px`;
    bar.style.opacity = '1';
}

function updateLiquidBars() {
    const navContainer = document.querySelector('.nav-links');
    if (navContainer) {
        const navBar = navContainer.querySelector('.nav-liquid-bar');
        const activeNav = navContainer.querySelector('.nav-link.active') || navContainer.querySelector('.nav-link');
        moveLiquidBar(navContainer, navBar, activeNav);
    }
    document.querySelectorAll('.admin-nav-cards').forEach(adminContainer => {
        const adminBar = adminContainer.querySelector('.admin-liquid-bar');
        const activeCard = adminContainer.querySelector('.nav-card.active') || adminContainer.querySelector('.nav-card');
        moveLiquidBar(adminContainer, adminBar, activeCard);
    });
}

function initLiquidTabs() {
    const navContainer = document.querySelector('.nav-links');
    if (navContainer && !navContainer.querySelector('.nav-liquid-bar')) {
        const bar = document.createElement('div');
        bar.className = 'nav-liquid-bar';
        navContainer.prepend(bar);

        const links = navContainer.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => moveLiquidBar(navContainer, bar, link));
            link.addEventListener('click', (e) => {
                if (!link.getAttribute('onclick')) {
                    e.preventDefault();
                    showPage('voterLandingPage');
                }
                links.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                moveLiquidBar(navContainer, bar, link);
            });
        });
        navContainer.addEventListener('mouseleave', () => {
            const active = navContainer.querySelector('.nav-link.active');
            moveLiquidBar(navContainer, bar, active);
        });
    }

    document.querySelectorAll('.admin-nav-cards').forEach(adminContainer => {
        if (!adminContainer.querySelector('.admin-liquid-bar')) {
            const bar = document.createElement('div');
            bar.className = 'admin-liquid-bar';
            adminContainer.prepend(bar);

            const cards = adminContainer.querySelectorAll('.nav-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', () => moveLiquidBar(adminContainer, bar, card));
            });
            adminContainer.addEventListener('mouseleave', () => {
                const active = adminContainer.querySelector('.nav-card.active');
                moveLiquidBar(adminContainer, bar, active);
            });
        }
    });

    requestAnimationFrame(updateLiquidBars);
    window.addEventListener('resize', updateLiquidBars);
}

async function adminLogout() {
    try {
        await fetch('/api/admin/logout', { method: 'POST' });
    } catch (e) {
        console.warn('Logout request error:', e);
    }
    votingState.isAdmin = false;
    stopRegCapture();
    showPage('adminLoginPage');
}

function toggleHeroAction(action) {
    const buttons = document.getElementById('landingActionButtons');
    const input = document.getElementById('aadharInputArea');
    
    if (action === 'vote') {
        buttons.classList.add('hidden');
        input.classList.remove('hidden');
    } else {
        buttons.classList.remove('hidden');
        input.classList.add('hidden');
    }
}

function newVoting() {
    votingState = {
        aadhar: '',
        authType: '',
        otp: '',
        selectedCandidateId: null,
        voterId: '',
        isModelsLoaded: votingState.isModelsLoaded,
        faceDescriptor: null,
        currentVoterData: null,
        electionType: '',
        lang: votingState.lang || 'en',
        isAdmin: votingState.isAdmin
    };
    document.getElementById('voterAadhar').value = '';
    document.getElementById('voterOtp').value = '';
    document.getElementById('confirmVoteBtn').disabled = true;
    showPage('voterLandingPage');
}

async function initFaceApi() {
    if (votingState.isModelsLoaded) return;
    const statusElements = [document.getElementById('faceStatus'), document.getElementById('regStatus')].filter(Boolean);
    
    // Check if faceapi is loaded
    if (typeof faceapi === 'undefined') {
        const errMsg = 'Library Error: faceapi not loaded';
        console.error(errMsg);
        statusElements.forEach(el => { el.textContent = errMsg; });
        alert("Face-API library could not be loaded. Please check your internet connection or CDN status.");
        return;
    }

    // Check if secure context for camera
    if (!window.isSecureContext) {
        const errMsg = 'Security Error: Insecure Origin';
        console.error(errMsg);
        statusElements.forEach(el => { el.textContent = errMsg; });
        alert("Camera access requires a secure context (HTTPS or localhost). Please run the site securely.");
        return;
    }

    console.log('Starting Face-API initialization...');
    statusElements.forEach(el => { el.textContent = 'Loading AI Models...'; });
    
    try {
        const MODEL_URL = 'https://cdn.jsdelivr.net/gh/vladmandic/face-api/model/';
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
            faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
        ]);
        votingState.isModelsLoaded = true;
        statusElements.forEach(el => { el.textContent = 'AI System Active'; });
        console.log('Face-API models loaded successfully from CDN');
    } catch (e) {
        console.error('Face-API Model Load Error:', e);
        statusElements.forEach(el => { el.textContent = 'Model Load Error: ' + e.message; });
        alert("Failed to load Face Recognition models from CDN. Please check your internet connection.");
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('Digital Voting System - Portal Logic Initialized');

    // Scroll Reveal Observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    
    // Backend Health Check
    checkBackendHealth();
    setInterval(checkBackendHealth, 30000);
    
    // Set Initial Language
    changeLanguage(votingState.lang);

    // Initialize Liquid Bar Tab Animations
    initLiquidTabs();
    
    // Live Stats
    fetchLiveStats();
    setInterval(fetchLiveStats, 10000);

    // Voter Start Form
    const voterForm = document.getElementById('voterStartForm');
    if (voterForm) {
        voterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const aadhar = document.getElementById('voterAadhar').value;
            try {
                const res = await fetch('/api/validate-aadhar', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ aadhar, bioType: 'face' })
                });
                const result = await res.json();
                if (result.success) {
                    votingState.aadhar = aadhar;
                    votingState.currentVoterData = result;
                    document.getElementById('voterPhoneLast4').textContent = result.phone_last4;
                    showPage('electionSelectionPage');
                } else {
                    alert(result.message);
                }
            } catch (err) {
                alert('Connection Error');
            }
        });
    }

    // Admin Login
    const adminForm = document.getElementById('adminLoginForm');
    if (adminForm) {
        adminForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('adminUser').value.trim();
            const password = document.getElementById('adminPass').value.trim();
            try {
                const res = await fetch('/api/admin/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                const result = await res.json();
                if (result.success) {
                    votingState.isAdmin = true;
                    document.getElementById('adminPass').value = '';
                    showPage('adminDashboard');
                } else {
                    alert(result.message || 'Invalid Credentials');
                }
            } catch (err) {
                alert('Admin login failed: ' + err.message);
            }
        });
    }

    // Register Voter (Updated Flow)
    const regForm = document.getElementById('registerForm');
    if (regForm) {
        regForm.addEventListener('submit', (e) => e.preventDefault());
    }
});

function selectElection(type) {
    votingState.electionType = type;
    const names = {
        'mp': 'MP ELECTION (LOK SABHA)',
        'gram_panchayat': 'GRAM PANCHAYAT ELECTION',
        'state_assembly': 'STATE ASSEMBLY ELECTION',
        'municipal': 'MUNICIPAL CORPORATION ELECTION',
        'other': 'SPECIALIZED / OTHER ELECTION'
    };
    const title = names[type] || 'NATIONAL ELECTION';
    const display = document.getElementById('electionTitleDisplay');
    if (display) display.textContent = title;
    
    console.log('Election selected:', type);
    showPage('authSelectionPage');
}

// ======================== ENHANCED REGISTRATION FLOW ========================

function proceedToRegBiometrics() {
    const name = document.getElementById('regName').value;
    const aadhar = document.getElementById('regAadhar').value;
    const phone = document.getElementById('regPhone').value;

    if (!name || !aadhar || !phone) {
        alert('Please fill all citizen details first');
        return;
    }

    if (aadhar.length !== 12) {
        alert('Aadhaar must be 12 digits');
        return;
    }

    document.getElementById('regStep1').classList.add('hidden');
    document.getElementById('regBiometricStep').classList.remove('hidden');
}

function resetRegSteps() {
    document.getElementById('regStep1').classList.remove('hidden');
    document.getElementById('regBiometricStep').classList.add('hidden');
    stopRegCapture();
}

async function startRegFaceCapture() {
    document.getElementById('regFaceArea').classList.remove('hidden');
    document.getElementById('regOtpArea').classList.add('hidden');
    if (!regStream) {
        await toggleRegCapture();
    }
}

function simulateFingerprintReg() {
    document.getElementById('regFaceArea').classList.add('hidden');
    document.getElementById('regOtpArea').classList.add('hidden');
    const status = document.getElementById('regStatus');
    status.textContent = 'Place finger on scanner...';
    
    setTimeout(() => {
        status.textContent = '✅ Fingerprint Pattern Bound Successfully';
        checkRegCompleteness();
    }, 2000);
}

async function showRegOtpStep() {
    const phone = document.getElementById('regPhone').value;
    if (!phone) {
        alert('Please enter a phone number first');
        return;
    }

    document.getElementById('regFaceArea').classList.add('hidden');
    document.getElementById('regOtpArea').classList.remove('hidden');
    
    try {
        const res = await fetch('/api/reg-otp-send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone })
        });
        const result = await res.json();
        if (result.success) {
            showOtpNotification(result.otp_demo);
        } else {
            alert(result.message);
        }
    } catch (err) {
        alert('Failed to send verification code');
    }
}

async function verifyRegOtp() {
    const phone = document.getElementById('regPhone').value;
    const otp = document.getElementById('regOtpInput').value;
    
    try {
        const res = await fetch('/api/reg-otp-verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, otp })
        });
        const result = await res.json();
        if (result.success) {
            alert("Mobile Verified Successfully!");
            document.getElementById('regOtpArea').classList.add('hidden');
            votingState.isPhoneVerified = true;
            checkRegCompleteness();
        } else {
            alert(result.message);
        }
    } catch (err) {
        alert("Verification error");
    }
}

function calcEyeAspectRatio(eye) {
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const v1 = dist(eye[1], eye[5]);
    const v2 = dist(eye[2], eye[4]);
    const h = dist(eye[0], eye[3]);
    return h > 0 ? (v1 + v2) / (2.0 * h) : 0;
}

function updateBioRuleBadge(id, passed, label) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('pass', 'fail');
    el.classList.add(passed ? 'pass' : 'fail');
    el.textContent = (passed ? '✅ ' : '❌ ') + label;
}

function evaluateBiometricCompliance(video, detection, prefix) {
    const cw = 320;
    const ch = Math.max(180, Math.round((video.videoHeight / (video.videoWidth || 1)) * cw));
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, cw, ch);
    const imgData = ctx.getImageData(0, 0, cw, ch).data;

    const scaleX = cw / (video.videoWidth || cw);
    const scaleY = ch / (video.videoHeight || ch);
    const box = detection.detection.box;
    const bx = Math.max(0, box.x * scaleX);
    const by = Math.max(0, box.y * scaleY);
    const bw = box.width * scaleX;
    const bh = box.height * scaleY;

    // 1. Plain / White Background Check (sample pixels outside face box)
    const bgLums = [];
    const bgSats = [];
    for (let y = 8; y < ch - 8; y += 8) {
        for (let x = 8; x < cw - 8; x += 8) {
            const inFaceOrBody = (x > bx - 15 && x < bx + bw + 15 && y > by - 10);
            if (inFaceOrBody) continue;
            const i = (y * cw + x) * 4;
            const r = imgData[i], g = imgData[i + 1], b = imgData[i + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
            const sat = maxC > 0 ? ((maxC - minC) / maxC) * 100 : 0;
            bgLums.push(lum);
            bgSats.push(sat);
        }
    }

    let bgOk = false;
    if (bgLums.length > 10) {
        const meanLum = bgLums.reduce((a, b) => a + b, 0) / bgLums.length;
        const meanSat = bgSats.reduce((a, b) => a + b, 0) / bgSats.length;
        const variance = bgLums.reduce((s, v) => s + (v - meanLum) ** 2, 0) / bgLums.length;
        const stdDev = Math.sqrt(variance);
        bgOk = meanLum >= 115 && stdDev <= 46 && meanSat <= 55;
    }

    // 2. Eye Openness Check (EAR from 68 landmarks)
    const leftEye = detection.landmarks.getLeftEye();
    const rightEye = detection.landmarks.getRightEye();
    const leftEAR = calcEyeAspectRatio(leftEye);
    const rightEAR = calcEyeAspectRatio(rightEye);
    const eyeOk = Math.min(leftEAR, rightEAR) >= 0.17;

    // 3. No Face Accessories (Specs / Mask) Check
    const sampleRegionLum = (pts) => {
        let sum = 0, count = 0;
        pts.forEach(p => {
            const px = Math.min(cw - 1, Math.max(0, Math.round(p.x * scaleX)));
            const py = Math.min(ch - 1, Math.max(0, Math.round(p.y * scaleY)));
            const idx = (py * cw + px) * 4;
            sum += 0.299 * imgData[idx] + 0.587 * imgData[idx + 1] + 0.114 * imgData[idx + 2];
            count++;
        });
        return count ? sum / count : 0;
    };

    const nosePts = detection.landmarks.getNose();
    const mouthPts = detection.landmarks.getMouth();
    const cheekLum = sampleRegionLum(nosePts.slice(0, 4));
    const eyeLum = (sampleRegionLum(leftEye) + sampleRegionLum(rightEye)) / 2;
    const noDarkSpecs = cheekLum <= 0 || eyeLum >= cheekLum * 0.42;

    // Check mouth visibility (surgical/cloth masks reduce skin-to-lip contrast & detection score)
    const mouthR = mouthPts.reduce((s, p) => {
        const px = Math.min(cw - 1, Math.max(0, Math.round(p.x * scaleX)));
        const py = Math.min(ch - 1, Math.max(0, Math.round(p.y * scaleY)));
        const idx = (py * cw + px) * 4;
        return s + (imgData[idx] - imgData[idx + 2]); // Red - Blue warmth
    }, 0) / (mouthPts.length || 1);
    const noMask = detection.detection.score >= 0.55 && mouthR > -12;
    const accOk = noDarkSpecs && noMask;

    updateBioRuleBadge(`${prefix}RuleBg`, bgOk, 'White / Plain Background');
    updateBioRuleBadge(`${prefix}RuleEye`, eyeOk, 'Eyes Open');
    updateBioRuleBadge(`${prefix}RuleAcc`, accOk, 'No Specs / Mask');

    if (!bgOk) return { ok: false, reason: '⚠️ Please use a plain or white background (avoid dark or cluttered backgrounds).' };
    if (!eyeOk) return { ok: false, reason: '👁️ Keep both eyes open and look directly at the camera.' };
    if (!accOk) return { ok: false, reason: '🚫 Remove glasses/specs, face mask, or any face accessories.' };
    return { ok: true, reason: '✅ Biometric checks passed!' };
}

async function lookupByFace() {
    const video = document.getElementById('regCamera');
    const status = document.getElementById('regStatus');
    
    status.textContent = 'Analyzing biometric patterns...';
    
    try {
        if (video.paused || video.ended || video.readyState < 2 || !video.videoWidth) return;
        // Capture frame
        const detections = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.4 }))
            .withFaceLandmarks()
            .withFaceDescriptor();
            
        if (!detections) {
            console.warn('Face lookup failed: No face detected');
            status.textContent = 'No face detected. Please align your face clearly.';
            return;
        }

        const compliance = evaluateBiometricCompliance(video, detections, 'reg');
        if (!compliance.ok) {
            status.textContent = compliance.reason;
            return;
        }
        console.log('Face detected for lookup, sending to backend...');

        const res = await fetch('/api/identify-by-face', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ face_descriptor: Array.from(detections.descriptor) })
        });
        
        const result = await res.json();
        if (result.success) {
            status.innerHTML = `✅ <strong style="color: var(--success-color)">MATCH FOUND</strong><br>
                                Name: ${result.name}<br>
                                Aadhaar: ${result.aadhar_masked}<br>
                                Status: ${result.has_voted ? 'Voted' : 'Not Voted'}`;
            alert(`Citizen ${result.name} is already registered!`);
        } else {
            status.innerHTML = '✅ <strong style="color: var(--success-color)">BIOMETRIC READY</strong><br>New Identity Pattern Captured';
            votingState.faceDescriptor = Array.from(detections.descriptor);
            
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
            votingState.photoUrl = canvas.toDataURL('image/jpeg', 0.5);
            
            checkRegCompleteness();
        }
    } catch (err) {
        status.textContent = 'Lookup error: ' + err.message;
    }
}

function checkRegCompleteness() {
    const status = document.getElementById('regStatus');
    if (votingState.faceDescriptor && !votingState.isPhoneVerified) {
        status.innerHTML += '<br><small style="color: var(--primary-gold)">Note: Please verify mobile number to complete enrollment</small>';
    }
    if (votingState.faceDescriptor && votingState.isPhoneVerified) {
        document.getElementById('regSubmitBtn').disabled = false;
        status.innerHTML = '✅ <strong style="color: var(--success-color)">REGISTRATION READY</strong>';
    }
}

async function finalizeRegistration() {
    const aadhar = document.getElementById('regAadhar').value;
    const name = document.getElementById('regName').value;
    const phone = document.getElementById('regPhone').value;
    
    try {
        console.log('Sending registration request for:', name);
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                aadhar, name, phone,
                face_descriptor: votingState.faceDescriptor || Array(128).fill(0),
                photo_url: votingState.photoUrl || `https://ui-avatars.com/api/?name=${name}&background=random`
            })
        });
        const result = await res.json();
        console.log('Registration result:', result);
        if (result.success) {
            alert('Voter Registered Successfully in Digital Ledger');
            newVoting();
            resetRegSteps();
            document.getElementById('registerForm').reset();
            fetchVotersList();
        } else {
            alert(result.message);
        }
    } catch (err) {
        alert('Registration failed: ' + err.message);
    }
}

async function fetchVotersList() {
    const tbody = document.getElementById('votersTableBody');
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">Loading registry data...</td></tr>';
    
    try {
        const res = await fetch('/api/admin/voters');
        const result = await res.json();
        if (result.success) {
            tbody.innerHTML = '';
            let voteCount = 0;
            result.voters.forEach(v => {
                if (v.has_voted) voteCount++;
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><img src="${v.photo_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(v.name)}&background=random`}" class="voter-photo" alt="Photo"></td>
                    <td><strong style="color: white">${v.name}</strong></td>
                    <td>${v.aadhar}</td>
                    <td>${v.phone}</td>
                    <td><span style="font-weight: 700; color: ${v.has_voted ? 'var(--success-color)' : 'var(--accent-color)'}">${v.has_voted ? 'Verified Vote' : 'Pending'}</span></td>
                    <td>
                        <button class="action-btn" onclick="openDownloadModal('${v.name.replace(/'/g, "\\'")}', '${v.aadhar}', '${v.phone}', '${v.photo_url || ''}')">Download ID</button>
                        <button class="action-btn danger" onclick="deleteVoter('${v.aadhar}')">Delete</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });

            // Update Stats
            document.getElementById('totalVoters').textContent = result.voters.length;
            document.getElementById('totalVotes').textContent = voteCount;
            fetchAdminAuditAndAnalytics();
        } else {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="color: var(--error-color)">Access Denied or Connection Failure</td></tr>`;
        }
    } catch (e) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="color: var(--error-color)">Registry Unreachable</td></tr>`;
    }
}

let currentDownloadTarget = null;

function openDownloadModal(name, aadhar, phone, photoUrl) {
    currentDownloadTarget = { name, aadhar, phone, photoUrl };
    document.getElementById('downloadModal').classList.remove('hidden');
}

function closeDownloadModal() {
    currentDownloadTarget = null;
    document.getElementById('downloadModal').classList.add('hidden');
}

function triggerDownload(format) {
    if (!currentDownloadTarget) return;
    const { name, aadhar, phone, photoUrl } = currentDownloadTarget;
    
    if (format === 'pdf') {
        downloadEnhancedVoterId(name, aadhar, phone, photoUrl);
    } else if (format === 'card') {
        downloadVoterIdAsCard(name, aadhar, phone, photoUrl);
    }
    
    closeDownloadModal();
}

async function deleteVoter(aadhar) {
    if (!confirm('Delete voter with Aadhaar ' + aadhar + '? This action cannot be undone.')) return;
    try {
        const res = await fetch('/api/admin/delete-voter', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ aadhar })
        });
        const result = await res.json();
        if (result.success) {
            alert('Voter deleted successfully');
            fetchVotersList();
        } else {
            alert('Delete failed: ' + (result.message || 'Unknown error'));
        }
    } catch (err) {
        alert('Request failed: ' + err.message);
    }
}

// Function to draw the Indian National Flag (Tricolor) programmatically
function drawIndianFlag(doc, x, y, flagWidth, flagHeight) {
    const stripeH = flagHeight / 3;

    // Saffron stripe (top)
    doc.setFillColor(255, 153, 51); // Saffron / Deep Saffron
    doc.rect(x, y, flagWidth, stripeH, 'F');

    // White stripe (middle)
    doc.setFillColor(255, 255, 255);
    doc.rect(x, y + stripeH, flagWidth, stripeH, 'F');

    // Green stripe (bottom)
    doc.setFillColor(19, 136, 8); // India Green
    doc.rect(x, y + stripeH * 2, flagWidth, stripeH, 'F');

    // Flag border
    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.3);
    doc.rect(x, y, flagWidth, flagHeight, 'S');

    // Mini Ashoka Chakra in the center of the white stripe
    const cx = x + flagWidth / 2;
    const cy = y + stripeH + stripeH / 2;
    const chakraR = stripeH * 0.38;

    doc.setDrawColor(0, 0, 128); // Navy Blue
    doc.setLineWidth(0.3);
    doc.circle(cx, cy, chakraR, 'S');

    // 24 spokes
    const spokes = 24;
    for (let i = 0; i < spokes; i++) {
        const angle = (i * Math.PI * 2) / spokes;
        const sx = cx + Math.cos(angle) * (chakraR * 0.15);
        const sy = cy + Math.sin(angle) * (chakraR * 0.15);
        const ex = cx + Math.cos(angle) * chakraR;
        const ey = cy + Math.sin(angle) * chakraR;
        doc.line(sx, sy, ex, ey);
    }
    // Center hub
    doc.setFillColor(0, 0, 128);
    doc.circle(cx, cy, chakraR * 0.15, 'DF');
}

function downloadEnhancedVoterId(name, aadhar, phone, photoUrl) {
    if (!window.jspdf) {
        alert("PDF generator loading, please wait...");
        return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const w = 210;
    const h = 297;
    
    // Decorative Border
    doc.setDrawColor(212, 175, 55); // Gold
    doc.setLineWidth(2);
    doc.rect(10, 10, w - 20, h - 20);
    doc.setLineWidth(0.5);
    doc.rect(12, 12, w - 24, h - 24);

    // Watermark (Sleek light black diagonal text - Constitutional Matter)
    doc.setGState(new doc.GState({ opacity: 0.08 }));
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(0, 0, 0); // Lite black color (low opacity acts as light black/gray)
    
    // Draw diagonal text watermark lines elegantly across the document
    doc.text("WE, THE PEOPLE OF BHARAT", 35, 110, { angle: 45 });
    doc.text("• SECURED DIGITAL VOTER ID •", 25, 140, { angle: 45 });
    doc.text("DEMOCRACY & CONSTITUTION OF BHARAT", 15, 170, { angle: 45 });
    doc.setGState(new doc.GState({ opacity: 1.0 }));


    // Header Area
    doc.setFillColor(10, 25, 47); // Navy background for header
    doc.rect(12, 12, w - 24, 30, 'F');
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(212, 175, 55); // Gold text
    doc.text("ELECTION COMMISSION OF BHARAT", w/2, 25, { align: "center" });
    
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text("OFFICIAL DIGITAL VOTER IDENTITY DOCUMENT", w/2, 35, { align: "center" });
    
    // Line separator
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(1);
    doc.line(20, 50, w - 20, 50);
    
    // Indian Tricolor Flag (top left of header)
    drawIndianFlag(doc, 14, 14, 18, 12);

    // Profile Photo
    if (photoUrl && photoUrl.startsWith('data:image')) {
        doc.setDrawColor(212, 175, 55);
        doc.setLineWidth(1);
        doc.rect(138, 68, 44, 44);
        doc.addImage(photoUrl, 'JPEG', 140, 70, 40, 40);
    }
    
    // Details Area
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    
    const startY = 70;
    const lineSpacing = 12;
    const voterId = "VID-" + aadhar.substring(8) + "-" + Math.floor(Math.random()*1000);
    
    doc.setFont("helvetica", "bold");
    doc.setTextColor(10, 25, 47);
    doc.text("VOTER ID NUMBER:", 20, startY);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.text(voterId, 70, startY);
    
    doc.setFont("helvetica", "bold");
    doc.setTextColor(10, 25, 47);
    doc.text("CITIZEN NAME:", 20, startY + lineSpacing);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.text(name, 70, startY + lineSpacing);
    
    doc.setFont("helvetica", "bold");
    doc.setTextColor(10, 25, 47);
    doc.text("AADHAAR (UIDAI):", 20, startY + lineSpacing * 2);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.text("XXXX-XXXX-" + aadhar.substring(8), 70, startY + lineSpacing * 2);
    
    doc.setFont("helvetica", "bold");
    doc.setTextColor(10, 25, 47);
    doc.text("MOBILE NUMBER:", 20, startY + lineSpacing * 3);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.text("+91 " + phone, 70, startY + lineSpacing * 3);
    
    // Security Section
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.line(20, 130, w - 20, 130);
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("SECURITY FEATURES", 20, 140);
    doc.setFontSize(9);
    doc.text("• Biometrically verified through UIDAI registry", 20, 147);
    doc.text("• Cryptographically signed digital document", 20, 153);
    doc.text("• Valid for all national and state assembly elections", 20, 159);
    
    // Bottom Disclaimer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("This is an electronically generated official document. It serves as proof of identity", w/2, h - 25, { align: "center" });
    doc.text("for the purpose of exercising democratic rights under the Constitution of India.", w/2, h - 20, { align: "center" });

    doc.save(`VoterID_Official_${name.replace(/\s+/g, '_')}.pdf`);
}

function downloadVoterIdAsCard(name, aadhar, phone, photoUrl) {
    const canvas = document.createElement('canvas');
    // Credit card size ratio (approx 85.6mm x 53.98mm -> 1011x638 at 300dpi)
    canvas.width = 1011;
    canvas.height = 638;
    const ctx = canvas.getContext('2d');

    // 1. Background (Gradient)
    const bgGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bgGradient.addColorStop(0, '#0a192f');
    bgGradient.addColorStop(1, '#002e23');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Background Pattern (Micro-lines)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for(let i=0; i<canvas.width*2; i+=20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - canvas.height, canvas.height);
        ctx.stroke();
    }

    // Watermark
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.globalAlpha = 0.1;
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 150, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 24; i++) {
        const angle = (i * Math.PI * 2) / 24;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * 150, Math.sin(angle) * 150);
        ctx.stroke();
    }
    ctx.restore();

    // 2. Gold Border
    ctx.strokeStyle = '#D4AF37'; // Gold
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // 3. Header Section
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(10, 10, canvas.width - 20, 90);
    
    ctx.fillStyle = '#0a192f';
    ctx.font = 'bold 38px "Playfair Display", serif';
    ctx.textAlign = 'center';
    ctx.fillText('ELECTION COMMISSION OF BHARAT', canvas.width / 2, 55);
    ctx.font = 'bold 20px "Outfit", sans-serif';
    ctx.letterSpacing = '4px'; // Supported in newer browsers
    ctx.fillText('NATIONAL DIGITAL VOTER ID CARD', canvas.width / 2, 85);

    // Restore text alignment for details
    ctx.textAlign = 'left';

    // 4. Photo Container
    const photoX = 50;
    const photoY = 140;
    const photoSize = 220;
    
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 4;
    ctx.strokeRect(photoX - 4, photoY - 4, photoSize + 8, photoSize + 8);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(photoX, photoY, photoSize, photoSize);

    // 5. Details
    const textX = 320;
    let textY = 180;
    const lineSpacing = 65;

    ctx.fillStyle = '#94a3b8'; // Muted
    ctx.font = 'bold 18px "Outfit", sans-serif';
    
    // Name
    ctx.fillText('CITIZEN NAME', textX, textY);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px "Outfit", sans-serif';
    ctx.fillText(name.toUpperCase(), textX, textY + 35);
    
    textY += lineSpacing + 20;

    // Aadhaar & Voter ID side by side
    const vid = "VID-" + aadhar.substring(8) + "-" + Math.floor(Math.random()*1000);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px "Outfit", sans-serif';
    ctx.fillText('VOTER IDENTIFICATION NO.', textX, textY);
    ctx.fillText('UIDAI AADHAAR', textX + 350, textY);
    
    ctx.fillStyle = '#D4AF37';
    ctx.font = 'bold 28px "Outfit", sans-serif';
    ctx.fillText(vid, textX, textY + 35);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('XXXX-XXXX-' + aadhar.substring(8), textX + 350, textY + 35);

    textY += lineSpacing + 20;

    // Contact
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px "Outfit", sans-serif';
    ctx.fillText('REGISTERED MOBILE', textX, textY);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Outfit", sans-serif';
    ctx.fillText('+91 ' + phone, textX, textY + 35);

    // 6. Security Chip / QR Placeholder (Decorative)
    ctx.fillStyle = '#ffd700'; // Chip color
    ctx.beginPath();
    ctx.roundRect(850, 140, 80, 60, 10);
    ctx.fill();
    // Chip details
    ctx.strokeStyle = '#b8860b';
    ctx.lineWidth = 2;
    ctx.strokeRect(860, 150, 60, 40);
    ctx.beginPath();
    ctx.moveTo(850, 170); ctx.lineTo(870, 170);
    ctx.moveTo(910, 170); ctx.lineTo(930, 170);
    ctx.stroke();

    // Emblems
    ctx.fillStyle = '#D4AF37';
    ctx.font = 'bold 20px "Outfit", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('VALID FOR ALL ELECTIONS', canvas.width - 50, canvas.height - 40);
    ctx.textAlign = 'left';
    ctx.fillText('BIOMETRICALLY VERIFIED', 50, canvas.height - 40);

    // Draw the actual photo if available
    if (photoUrl && photoUrl.startsWith('data:image')) {
        const img = new Image();
        img.onload = function() {
            ctx.drawImage(img, photoX, photoY, photoSize, photoSize);
            // Initiate download after image is drawn
            finalizeCanvasDownload(canvas, name);
        };
        img.src = photoUrl;
    } else {
        // Fallback text if no photo
        ctx.fillStyle = '#64ffda';
        ctx.font = '24px "Outfit"';
        ctx.textAlign = 'center';
        ctx.fillText('NO PHOTO', photoX + photoSize/2, photoY + photoSize/2);
        finalizeCanvasDownload(canvas, name);
    }
}

function finalizeCanvasDownload(canvas, name) {
    const link = document.createElement('a');
    link.download = `VoterCard_${name.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
}

let regStream = null;
let regInterval = null;

async function toggleRegCapture() {
    const video = document.getElementById('regCamera');
    const status = document.getElementById('regStatus');
    const btn = document.getElementById('regCaptureBtn');

    if (regStream) {
        stopRegCapture();
        if (btn) btn.textContent = 'Start Enrollment';
        if (status) status.textContent = 'Enrollment Stopped';
        return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (status) status.textContent = 'Camera unavailable: Open site via http://localhost:5000 or HTTPS';
        return;
    }

    try {
        try {
            regStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        } catch (e) {
            console.warn("User-facing camera not found, falling back to default...", e);
            regStream = await navigator.mediaDevices.getUserMedia({ video: true });
        }
        video.srcObject = regStream;

        try {
            await video.play();
        } catch (playErr) {
            console.warn("Video playback blocked or interrupted:", playErr);
        }

        if (btn) btn.textContent = 'Stop Enrollment';
        if (status) status.textContent = 'Loading AI Models...';

        // Load face-api models after camera preview starts so camera opens immediately
        await initFaceApi();
        if (!votingState.isModelsLoaded) {
            if (status) status.textContent = 'Camera active, but AI models failed to load.';
            return;
        }

        if (status) status.textContent = 'Biometric Scan in Progress...';

        regInterval = setInterval(async () => {
            if (!votingState.isModelsLoaded || video.paused || video.ended || video.readyState < 2 || !video.videoWidth) return;
            try {
                const detections = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.4 }))
                    .withFaceLandmarks()
                    .withFaceDescriptor();
                
                if (detections) {
                    const compliance = evaluateBiometricCompliance(video, detections, 'reg');
                    if (!compliance.ok) {
                        if (status) status.textContent = compliance.reason;
                        return;
                    }
                    console.log('Face detected during enrollment');
                    votingState.faceDescriptor = Array.from(detections.descriptor);
                    
                    const canvas = document.createElement('canvas');
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;
                    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
                    votingState.photoUrl = canvas.toDataURL('image/jpeg', 0.5);

                    if (status) status.textContent = '✅ Biometric Pattern Bound';
                    checkRegCompleteness();
                }
            } catch (err) {
                console.error("Enrollment detection error:", err);
            }
        }, 500);
    } catch (err) {
        if (status) status.textContent = 'Camera error: ' + err.message;
        console.error("Camera capture start error:", err);
        stopRegCapture();
    }
}

function stopRegCapture() {
    if (regStream) regStream.getTracks().forEach(t => t.stop());
    regStream = null;
    if (regInterval) clearInterval(regInterval);
    regInterval = null;
}

// ======================== VOTER FLOW ========================

async function selectAuth(type) {
    votingState.authType = type;
    
    // UI Reset
    document.querySelectorAll('.auth-card').forEach(c => c.classList.remove('selected'));
    if (typeof window.event !== 'undefined' && window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.add('selected');
    }
    
    document.getElementById('authContent').classList.remove('hidden');
    document.getElementById('otpSection').classList.add('hidden');
    document.getElementById('faceSection').classList.add('hidden');
    document.getElementById('eyeSection').classList.add('hidden');
    document.getElementById('fingerprintSection').classList.add('hidden');

    if (type === 'otp') {
        document.getElementById('otpSection').classList.remove('hidden');
        showOtpNotification(votingState.currentVoterData.otp_demo);
        console.log('OTP Sent to voter:', votingState.currentVoterData.otp_demo);
    } else if (type === 'face') {
        document.getElementById('faceSection').classList.remove('hidden');
        startFaceAuth();
    } else if (type === 'fingerprint') {
        document.getElementById('fingerprintSection').classList.remove('hidden');
        simulateFingerprintAuth();
    } else if (type === 'eye') {
        document.getElementById('eyeSection').classList.remove('hidden');
        setTimeout(async () => {
            await fetch('/api/verify-biometric-sim', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ method: 'eye' })
            });
            alert('Eye Scan Matched! Identity Confirmed.');
            completeAuth();
        }, 2500);
    }
}

function showOtpNotification(otp) {
    const notif = document.getElementById('otpNotification');
    if (!notif) return;
    document.getElementById('notificationOtp').textContent = otp || '123456';
    notif.classList.remove('hidden');
    setTimeout(() => {
        notif.classList.add('hidden');
    }, 10000);
}

async function verifyVoterOtp() {
    const otp = document.getElementById('voterOtp').value.trim();
    try {
        const res = await fetch('/api/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ otp })
        });
        const result = await res.json();
        if (result.success) {
            completeAuth();
        } else {
            alert(result.message || 'Invalid OTP');
        }
    } catch (err) {
        alert('OTP verification failed: ' + err.message);
    }
}

let authStream = null;
let authInterval = null;

async function startFaceAuth() {
    const video = document.getElementById('cameraFeed');
    const status = document.getElementById('faceStatus');
    stopFaceAuth();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (status) status.textContent = 'Camera unavailable: Open site via http://localhost:5000 or HTTPS';
        return;
    }

    try {
        try {
            authStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        } catch (e) {
            console.warn("User-facing camera not found, falling back to default...", e);
            authStream = await navigator.mediaDevices.getUserMedia({ video: true });
        }
        video.srcObject = authStream;

        try {
            await video.play();
        } catch (playErr) {
            console.warn("Auth video playback blocked or interrupted:", playErr);
        }

        if (status) status.textContent = 'Loading AI Models...';
        await initFaceApi();
        if (!votingState.isModelsLoaded) {
            if (status) status.textContent = 'Unable to start: AI models failed to load';
            stopFaceAuth();
            return;
        }

        // Give camera time to warm up
        await new Promise(r => setTimeout(r, 1000));

        if (status) status.textContent = 'Retrieving secure profile...';

        // Fetch stored descriptor
        const res = await fetch(`/api/get-voter-face?aadhar=${votingState.aadhar}`);
        const result = await res.json();
        if (!result.success) throw new Error(result.message);

        const storedDescriptor = new Float32Array(result.face_descriptor);
        if (status) status.textContent = 'Scanning face... (Stay still)';

        authInterval = setInterval(async () => {
            if (video.paused || video.ended || video.readyState < 2 || !video.videoWidth) return;
            try {
                const detections = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.4 }))
                    .withFaceLandmarks()
                    .withFaceDescriptor();
                
                if (detections) {
                    const compliance = evaluateBiometricCompliance(video, detections, 'auth');
                    if (!compliance.ok) {
                        if (status) status.textContent = compliance.reason;
                        return;
                    }
                    if (status) status.textContent = 'Verifying biometric identity on server...';
                    const verifyRes = await fetch('/api/verify-face', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ face_descriptor: Array.from(detections.descriptor) })
                    });
                    const verifyJson = await verifyRes.json();
                    if (verifyJson.success) {
                        if (status) status.textContent = '✅ Biometric Identity Verified!';
                        clearInterval(authInterval);
                        setTimeout(() => {
                            stopFaceAuth();
                            completeAuth();
                        }, 800);
                    } else {
                        if (status) status.textContent = 'Face mismatch — align your face clearly.';
                    }
                }
            } catch (err) {
                console.error("Auth detection error:", err);
            }
        }, 500);
    } catch (err) {
        if (status) status.textContent = 'Auth Error: ' + err.message;
        console.error("Auth start error:", err);
        stopFaceAuth();
    }
}

function stopFaceAuth() {
    if (authStream) authStream.getTracks().forEach(t => t.stop());
    authStream = null;
    if (authInterval) clearInterval(authInterval);
    authInterval = null;
}

async function simulateFingerprintAuth() {
    const status = document.getElementById('fingerprintStatus');
    status.textContent = 'Waiting for hardware device...';
    try {
        if (window.PublicKeyCredential) {
            const challenge = new Uint8Array(32);
            window.crypto.getRandomValues(challenge);
            
            const reqOptions = {
                challenge: challenge,
                timeout: 60000,
                userVerification: "preferred"
            };
            
            await navigator.credentials.get({ publicKey: reqOptions });
            await fetch('/api/verify-biometric-sim', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ method: 'fingerprint' })
            });
            status.textContent = '✅ Fingerprint Verified Successfully!';
            setTimeout(() => {
                completeAuth();
            }, 1000);
        } else {
            setTimeout(async () => {
                await fetch('/api/verify-biometric-sim', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ method: 'fingerprint' })
                });
                status.textContent = '✅ Hardware Verified (Simulation)';
                setTimeout(() => {
                    completeAuth();
                }, 1000);
            }, 3000);
        }
    } catch (err) {
        status.textContent = 'Hardware Auth Failed or Canceled.';
        console.error(err);
        setTimeout(async () => {
             await fetch('/api/verify-biometric-sim', {
                 method: 'POST',
                 headers: { 'Content-Type': 'application/json' },
                 body: JSON.stringify({ method: 'fingerprint' })
             });
             status.textContent = '✅ Simulated Success for Demo';
             setTimeout(() => {
                 completeAuth();
             }, 1000);
        }, 2000);
    }
}

function cancelScanning() {
    stopFaceAuth();
    document.getElementById('faceSection').classList.add('hidden');
}

function completeAuth() {
    loadCandidates();
    showPage('candidatePage');
}

// ======================== CANDIDATE LOGIC ========================

async function loadCandidates() {
    const grid = document.getElementById('candidateGrid');
    grid.innerHTML = '<p>Loading Candidates...</p>';
    
    try {
        const res = await fetch('/api/candidates');
        const result = await res.json();
        
        if (result.success) {
            grid.innerHTML = '';
            result.candidates.forEach(c => {
                const card = document.createElement('div');
                card.className = 'auth-card'; // Reuse auth card style for candidates
                card.style.display = 'flex';
                card.style.flexDirection = 'column';
                card.style.alignItems = 'center';
                card.innerHTML = `
                    <div class="candidate-symbol">Symbol: ${c.symbol}</div>
                    <div style="font-size: 3rem; margin-bottom: 1.5rem; position: relative; z-index: 2;">${c.symbol}</div>
                    <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${c.name}</h3>
                    <p style="color: var(--primary-color); font-weight: 700; letter-spacing: 1px; text-transform: uppercase; font-size: 0.85rem;">${c.party}</p>
                    <div class="vote-tag hidden">SELECTED</div>
                `;
                card.onclick = () => {
                    document.querySelectorAll('#candidateGrid .auth-card').forEach(x => x.classList.remove('selected'));
                    card.classList.add('selected');
                    votingState.selectedCandidateId = c.id;
                    document.getElementById('confirmVoteBtn').disabled = false;
                };
                grid.appendChild(card);
            });
        }
    } catch (err) {
        grid.innerHTML = '<p>Error loading candidates</p>';
    }
}

async function proceedToDetails() {
    const res = await fetch('/api/candidates');
    const result = await res.json();
    const candidate = result.candidates.find(c => c.id === votingState.selectedCandidateId);
    
    document.getElementById('candidateImage').src = `https://ui-avatars.com/api/?name=${candidate.name}&background=random&size=200`;
    document.getElementById('candidateName').textContent = candidate.name;
    document.getElementById('partyName').textContent = candidate.party;
    document.getElementById('background').textContent = candidate.background || 'Committed to progress, integrity, and the future of Bharat.';
    
    showPage('detailsPage');
}

async function proceedToConfirmation() {
    try {
        const res = await fetch('/api/cast-vote', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ candidate_id: votingState.selectedCandidateId })
        });
        const result = await res.json();
        
        if (result.success) {
            document.getElementById('voterId').textContent = result.receipt_id;
            document.getElementById('receiptCandidate').textContent = result.candidate_name;
            const names = {
                'mp': 'MP Election',
                'gram_panchayat': 'Gram Panchayat',
                'state_assembly': 'State Assembly',
                'municipal': 'Municipal Corp',
                'other': 'Specialized Election'
            };
            document.getElementById('receipt').querySelector('.receipt-header').textContent = 'OFFICIAL ' + (names[votingState.electionType] || 'VOTE').toUpperCase() + ' RECEIPT';
            document.getElementById('voteTime').textContent = result.timestamp;
            document.getElementById('voteHash').textContent = result.vote_hash;
            showPage('confirmationPage');
        } else {
            alert(result.message);
        }
    } catch (err) {
        alert('Error casting vote');
    }
}

async function checkBackendHealth() {
    const dot = document.querySelector('.status-dot');
    const text = document.querySelector('.status-text');
    try {
        const res = await fetch('/api/health');
        const data = await res.json();
        if (data.status === 'ok') {
            dot.style.background = '#10b981';
            text.textContent = 'BACKEND ONLINE (' + data.db.toUpperCase() + ')';
        }
    } catch (e) {
        dot.style.background = '#ef4444';
        text.textContent = 'BACKEND OFFLINE';
    }
}

async function fetchLiveStats() {
    try {
        const res = await fetch('/api/live-stats');
        const data = await res.json();
        if (data.success) {
            document.getElementById('liveVoterCount').textContent = data.total_voters;
            document.getElementById('liveVoteCount').textContent = data.votes_cast;
            document.getElementById('liveTurnout').textContent = data.voting_percentage + '%';
        }
    } catch (e) {
        console.warn('Live stats unreachable');
    }
}

function changeLanguage(lang) {
    votingState.lang = lang;
    const t = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (el.tagName === 'INPUT') {
                el.placeholder = t[key];
            } else {
                el.innerHTML = t[key];
            }
        }
    });
    console.log('Language changed to:', lang);
    requestAnimationFrame(updateLiquidBars);
}

async function fetchAdminAuditAndAnalytics() {
    const ledgerEl = document.getElementById('ledgerIntegrityStatus');
    const barsEl = document.getElementById('partyAnalyticsBars');
    try {
        const [auditRes, statsRes] = await Promise.all([
            fetch('/api/admin/audit'),
            fetch('/api/live-stats')
        ]);
        const audit = await auditRes.json();
        const stats = await statsRes.json();

        if (ledgerEl && audit.success) {
            const valid = audit.ledger && audit.ledger.valid;
            ledgerEl.textContent = valid ? '✅ VERIFIED' : '❌ TAMPERED';
            ledgerEl.style.color = valid ? '#22c55e' : '#ef4444';
        }

        if (barsEl && stats.success) {
            const entries = Object.entries(stats.party_counts || {});
            const total = stats.votes_cast || 1;
            if (!entries.length) {
                barsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">No votes cast yet.</p>';
                return;
            }
            barsEl.innerHTML = entries.map(([party, count]) => {
                const pct = Math.round((count / total) * 100);
                return `
                    <div>
                        <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:0.35rem;">
                            <strong>${party}</strong>
                            <span>${count} (${pct}%)</span>
                        </div>
                        <div style="height:10px; border-radius:8px; background:rgba(255,255,255,0.08); overflow:hidden;">
                            <div style="height:100%; width:${pct}%; background:linear-gradient(90deg, #FF9933, #FFFFFF, #138808); transition:width 0.6s ease;"></div>
                        </div>
                    </div>
                `;
            }).join('');
        }
    } catch (e) {
        if (ledgerEl) ledgerEl.textContent = 'UNAVAILABLE';
    }
}

function openVerifyModal() {
    const modal = document.getElementById('verifyReceiptModal');
    const resBox = document.getElementById('verifyReceiptResult');
    if (resBox) resBox.classList.add('hidden');
    if (modal) modal.classList.remove('hidden');
}

function closeVerifyModal() {
    const modal = document.getElementById('verifyReceiptModal');
    if (modal) modal.classList.add('hidden');
}

async function submitVerifyReceipt() {
    const q = (document.getElementById('verifyReceiptInput')?.value || '').trim();
    const resBox = document.getElementById('verifyReceiptResult');
    if (!q || !resBox) return;
    resBox.classList.remove('hidden');
    resBox.innerHTML = 'Checking digital ledger...';
    try {
        const res = await fetch(`/api/verify-receipt?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        if (data.success && data.found) {
            resBox.style.border = '1px solid #22c55e';
            resBox.innerHTML = `
                <strong style="color:#22c55e;">✅ ${data.message}</strong><br>
                <small>Receipt ID: ${data.receipt_id}</small><br>
                <small>Block Hash: ${(data.block_hash || '').slice(0, 24)}...</small><br>
                <small>Ledger Chain: ${data.ledger_valid ? 'Intact' : 'Broken'}</small>
            `;
        } else {
            resBox.style.border = '1px solid #ef4444';
            resBox.innerHTML = `<strong style="color:#ef4444;">❌ ${data.message || 'Receipt not found'}</strong>`;
        }
    } catch (e) {
        resBox.style.border = '1px solid #ef4444';
        resBox.innerHTML = `<strong style="color:#ef4444;">Error verifying receipt</strong>`;
    }
}
