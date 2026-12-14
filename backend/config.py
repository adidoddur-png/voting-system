"""Configuration, candidate registry, and security settings."""

import os
from werkzeug.security import generate_password_hash

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SECRET_KEY = os.getenv('SECRET_KEY', 'secure-voting-key-india-2024-xZ9!')
_default_db_file = '/tmp/database.json' if os.getenv('VERCEL') else os.path.join(BASE_DIR, 'database.json')
DB_FILE = os.getenv('DB_FILE', _default_db_file)
MONGO_URI = os.getenv('MONGO_URI', '')

ADMIN_USER = os.getenv('ADMIN_USER', 'admin')
ADMIN_PASS_HASH = generate_password_hash(os.getenv('ADMIN_PASS', 'admin123'))

CANDIDATES = [
    {
        'id': 1,
        'name': 'Narendra Rajput',
        'party': 'Bharat Janata Party',
        'abbr': 'BJP',
        'symbol': '🪷',
        'color': '#FF6B00',
        'age': 52,
        'constituency': 'Varanasi',
        'education': 'B.A. Political Science, Lucknow University',
        'experience': '25 years',
        'background': 'Senior leader with extensive experience in governance and development. Former Chief Minister with focus on infrastructure development, digital India initiative, and rural electrification.',
        'achievements': [
            'Launched Smart City Mission covering 100 cities',
            'Implemented PM Awas Yojana benefiting 1.2 crore families',
            'Boosted GDP growth to 8.2% in consecutive terms',
            'Led Make in India initiative attracting ₹40 lakh crore investment',
            'Implemented Swachh Bharat Mission - 12 crore toilets built'
        ],
        'policies': [
            'Viksit Bharat 2047 - Developed India Vision',
            'One Nation One Tax - GST uniformity',
            'Digital Economy & FinTech Revolution',
            'Strong Defence Modernisation',
            'Farmer Income Doubling by 2026'
        ],
        'votes': 0
    },
    {
        'id': 2,
        'name': 'Rahul Gandhiveer',
        'party': 'Indian National Congress',
        'abbr': 'INC',
        'symbol': '✋',
        'color': '#00A3E0',
        'age': 53,
        'constituency': 'Wayanad',
        'education': 'M.Phil. Development Studies, Cambridge University',
        'experience': '20 years',
        'background': 'Visionary leader focusing on social justice, equality and inclusive growth. Champion of NYAY Scheme for poverty eradication.',
        'achievements': [
            'Led Bharat Jodo Yatra across 3,500 km',
            'Championed NYAY - minimum income guarantee scheme',
            'Advocated for Caste Census for social equality',
            'Strengthened MNREGA during UPA government',
            'RTI Act introduction ensuring government transparency'
        ],
        'policies': [
            'Universal Basic Income for BPL families',
            'Free Education up to University Level',
            'Universal Healthcare - 50 lakh free treatment',
            'Reservation review and social equity',
            'Climate-first Agriculture Policy'
        ],
        'votes': 0
    },
    {
        'id': 3,
        'name': 'Arvind Kejriwala',
        'party': 'Aam Aadmi Party',
        'abbr': 'AAP',
        'symbol': '🧹',
        'color': '#0066CC',
        'age': 55,
        'constituency': 'New Delhi',
        'education': 'B.Tech IIT Kharagpur, Indian Revenue Service',
        'experience': '12 years',
        'background': 'IIT graduate and former IRS officer who left a secure government job to fight corruption. Known for free electricity, water, and world-class education in Delhi.',
        'achievements': [
            'Mohalla Clinic model - 1000+ free health clinics',
            'Free electricity up to 200 units for all Delhi residents',
            '24x7 free clean water supply in Delhi',
            'Delhi govt schools outperformed private schools in Board results',
            'Odd-Even scheme to combat Delhi air pollution'
        ],
        'policies': [
            '24x7 Free Electricity for households',
            'Free world-class government school education',
            'Zero corruption guarantee with Aam Aadmi helpline',
            'Mohalla Clinics in every ward nationally',
            'Clean Air Mission for all metro cities'
        ],
        'votes': 0
    },
    {
        'id': 4,
        'name': 'Mamata Banerjee',
        'party': 'All India Trinamool Congress',
        'abbr': 'AITC',
        'symbol': '🌸',
        'color': '#00A44B',
        'age': 68,
        'constituency': 'Kolkata South',
        'education': 'B.A. History, Jogamaya Devi College; Law degree, Jogesh Chandra Chaudhuri College',
        'experience': '40 years',
        'background': 'Iconic grassroots leader who fought against Left Front dominance for decades. Champion of Duare Sarkar and Lakshmir Bhandar schemes.',
        'achievements': [
            'Lakshmir Bhandar - ₹1000/month to 1.8 crore women',
            'Duare Sarkar - govt services at doorsteps of 9 crore',
            'Kanyashree Prakalpa - global UNESCO award',
            'Swasthya Sathi health scheme for 7.5 crore people',
            'Sabooj Sathi - free bicycles for 1 crore+ students'
        ],
        'policies': [
            'Women empowerment through direct benefit transfer',
            'Industry in Bengal - Silicon Valley of East India',
            'Federal structure protection & states rights',
            'Agricultural land protection policy',
            'Cultural heritage preservation of Bengal'
        ],
        'votes': 0
    },
    {
        'id': 5,
        'name': 'Chandrashekhar Rao',
        'party': 'Bharat Rashtra Samithi',
        'abbr': 'BRS',
        'symbol': '🌊',
        'color': '#E91E8C',
        'age': 70,
        'constituency': 'Medak',
        'education': 'B.A. Telugu Literature, Osmania University',
        'experience': '35 years',
        'background': 'Father of Telangana statehood movement. Known for Kaleshwaram Lift Irrigation Project and Rythu Bandhu farmer investment scheme.',
        'achievements': [
            'Achieved Telangana statehood in 2014 after 14-year struggle',
            "Kaleshwaram - world's largest multi-stage lift irrigation project",
            'Rythu Bandhu - ₹10,000/acre to 58 lakh farmers directly',
            'Dalit Bandhu - ₹10 lakh to every Dalit family',
            'Free electricity 24 hours to farmers in Telangana'
        ],
        'policies': [
            'National Rythu Bandhu for all Indian farmers',
            'Federal Cooperative Federalism model',
            'Water security & irrigation revolution',
            'Backward communities upliftment',
            'Hyderabad as Global Tech & Pharma Hub'
        ],
        'votes': 0
    },
    {
        'id': 6,
        'name': 'M.K. Stalin Jr.',
        'party': 'Dravida Munnetra Kazhagam',
        'abbr': 'DMK',
        'symbol': '🌅',
        'color': '#FF0000',
        'age': 71,
        'constituency': 'Kolathur, Chennai',
        'education': 'B.A. Economics, Loyola College; LL.B. Dr. Ambedkar Law College',
        'experience': '38 years',
        'background': 'Continuing Dravidian movement legacy. Champion of social justice, Tamil identity, and industrial development.',
        'achievements': [
            "Made Tamil Nadu India's #1 industrial investment destination",
            'Naan Mudhalvan - skill training for 10 lakh youth',
            'Illam Thedi Kalvi - education at home for 37 lakh students',
            'Kalaignar Magalir Urimai Thittam - ₹1000/month to women',
            'Muthalvarin Munneri Thittam - startup ecosystem support'
        ],
        'policies': [
            'Official Language rights - Tamil as official language',
            '3 language formula opposition - protect mother tongues',
            'Social justice through reservation & Dravidian model',
            'Industrialisation & job creation in Tamil Nadu',
            'NEET abolition for equal educational access'
        ],
        'votes': 0
    }
]
