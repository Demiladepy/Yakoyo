# Yàkóyò - Restaurant Finder App

A modern, AI-powered restaurant discovery platform designed specifically for food lovers, with a special focus on African cuisine and local dining experiences.

## 🍽️ Problem Statement

Finding authentic, high-quality restaurants that serve traditional African dishes like Amala, Jollof rice, and other local delicacies can be challenging, especially when traveling or in unfamiliar areas. Traditional restaurant discovery apps often lack:

- **Cultural Context**: Limited understanding of African cuisine and local food culture
- **Location-Aware Recommendations**: Generic suggestions that don't consider local preferences
- **Authentic Reviews**: Lack of culturally relevant restaurant reviews and ratings
- **Local Specialties**: Difficulty finding restaurants that serve traditional dishes

## 🎯 Solution

Yàkóyò (meaning "Let's eat" in Yoruba) addresses these challenges by providing:

- **Smart Search**: Advanced search functionality with location-based restaurant discovery
- **Interactive Maps**: Real-time Google Maps integration with restaurant markers and user location
- **Cultural Focus**: Specialized focus on African restaurants and traditional dining experiences
- **Smart Filtering**: Advanced filtering by cuisine type, rating, distance, and price range
- **Authentic Discovery**: Focus on local restaurants, street food, and traditional dining experiences

## 🏗️ Codebase Architecture

### Project Structure
```
restaurantFinder/
├── app/                          # Next.js 13+ App Router
│   ├── api/                      # API Routes
│   │   ├── google-place/        # Google Places API integration
│   │   └── auth/                # Authentication routes
│   ├── Login/                   # Login page
│   ├── SignIn/                  # Sign in page
│   ├── SignUp/                  # Sign up page
│   ├── layout.js                # Root layout with providers
│   └── page.js                  # Home page
├── components/                   # Reusable React components
│   ├── Home/                    # Home page components
│   │   ├── BusinessItem.js      # Individual restaurant card
│   │   ├── BusinessList.js      # Restaurant list with scrolling
│   │   ├── CategoryList.js      # Cuisine category selector
│   │   ├── GoogleMapView.js     # Interactive map component
│   │   ├── Markers.js           # Map markers for restaurants
│   │   ├── RangeSelect.js       # Distance radius selector
│   │   └── SelectRating.js      # Rating filter component
│   ├── HeaderNavBar.js          # Navigation header
│   └── SkeltonLoading.js        # Loading skeleton component
├── context/                      # React Context providers
│   ├── AuthContext.js           # Firebase authentication
│   ├── SelectedBusinessContext.js # Selected restaurant state
│   └── UserLocationContext.js   # User location state
├── lib/                         # Utility libraries
│   └── firebase.js              # Firebase configuration
├── Shared/                      # Shared utilities and data
│   ├── Data.js                  # Static data (categories, ratings)
│   └── GlobalApi.js             # API service functions
└── public/                      # Static assets
    └── [images]                 # Restaurant and UI images
```

### Architecture Patterns

- **Component-Based Architecture**: Modular React components with clear separation of concerns
- **Context API**: Global state management for authentication, location, and selected business
- **API Routes**: Server-side API endpoints for external service integration
- **Custom Hooks**: Reusable logic for authentication and location services
- **Provider Pattern**: Context providers for state management across components

## 🛠️ Technology Stack

### Frontend
- **Next.js 13.4.12** - React framework with App Router
- **React 18.2.0** - UI library
- **Tailwind CSS 3.3.3** - Utility-first CSS framework
- **@react-google-maps/api 2.19.2** - Google Maps integration

### Backend & APIs
- **Next.js API Routes** - Server-side API endpoints
- **Google Places API** - Restaurant discovery and location data
- **OpenRouter GPT-4o** - AI-powered recommendations via OpenRouter
- **Firebase 12.2.1** - Authentication and database
- **NextAuth.js 4.22.3** - Authentication framework

### Development Tools
- **Axios 1.4.0** - HTTP client
- **PostCSS 8.4.27** - CSS processing
- **Autoprefixer 10.4.14** - CSS vendor prefixing

## 📊 Data Model

### Core Entities

#### User
```javascript
{
  uid: string,           // Firebase user ID
  email: string,         // User email
  displayName: string,   // User display name
  photoURL: string,      // Profile picture URL
  createdAt: timestamp,  // Account creation date
  preferences: {         // User preferences
    cuisineTypes: string[],
    maxDistance: number,
    priceRange: string
  }
}
```

#### Business (Restaurant)
```javascript
{
  place_id: string,      // Google Places ID
  name: string,          // Restaurant name
  rating: number,        // Average rating (1-5)
  user_ratings_total: number, // Total number of reviews
  price_level: number,   // Price level (1-4)
  vicinity: string,      // Address/area
  geometry: {            // Location coordinates
    location: {
      lat: number,
      lng: number
    }
  },
  photos: [              // Restaurant photos
    {
      photo_reference: string,
      height: number,
      width: number
    }
  ],
  types: string[],       // Cuisine types
  opening_hours: {       // Operating hours
    open_now: boolean,
    weekday_text: string[]
  }
}
```

#### Location
```javascript
{
  lat: number,           // Latitude
  lng: number,           // Longitude
  address: string,       // Formatted address
  city: string,          // City name
  country: string        // Country name
}
```

#### Chat Message
```javascript
{
  id: string,            // Unique message ID
  text: string,          // Message content
  sender: 'user' | 'ai', // Message sender
  timestamp: Date,       // Message timestamp
  location?: {           // Optional location context
    lat: number,
    lng: number
  }
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Cloud Platform account
- Firebase project
- OpenRouter API access

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/restaurantFinder.git
   cd restaurantFinder
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Google APIs
   GOOGLE_API_KEY=your_google_maps_api_key
   NEXT_PUBLIC_GOOGLE_API_KEY=your_google_maps_api_key
   
   # OpenRouter AI
   OPENROUTER_API_KEY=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
   SITE_URL=http://localhost:3000
   
   # Firebase Configuration
   FIREBASE_API_KEY=your_firebase_api_key
   FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   FIREBASE_APP_ID=your_app_id
   FIREBASE_MEASUREMENT_ID=your_measurement_id
   
   # NextAuth
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret
   ```

4. **Firebase Setup**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password and Google)
   - Enable Firestore Database
   - Copy your Firebase config to `lib/firebase.js`

5. **Google APIs Setup**
   - Enable Google Places API
   - Enable Google Maps JavaScript API
   - Create API keys in [Google Cloud Console](https://console.cloud.google.com/)

6. **OpenRouter Setup**
   - Sign up at [OpenRouter](https://openrouter.ai/)
   - Get your API key from the dashboard
   - The provided key is already configured for GPT-4o access

### Running the Application

1. **Development Mode**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

2. **Production Build**
   ```bash
   npm run build
   npm start
   # or
   yarn build
   yarn start
   ```

3. **Linting**
   ```bash
   npm run lint
   # or
   yarn lint
   ```

## 🏛️ Architecture Diagram

```mermaid
graph TB
    subgraph "Client Side"
        A[Next.js App] --> B[React Components]
        B --> C[Context Providers]
        C --> D[Authentication Context]
        C --> E[Location Context]
        C --> F[Business Context]
    end
    
    subgraph "API Layer"
        G[Next.js API Routes] --> H[Google Places API]
        G --> I[OpenRouter AI API]
        G --> J[Firebase Auth]
    end
    
    subgraph "External Services"
        K[Google Maps]
        L[Google Places]
        M[OpenRouter GPT-4o]
        N[Firebase]
    end
    
    A --> G
    H --> L
    I --> M
    J --> N
    B --> K
    
    subgraph "Data Flow"
        O[User Location] --> P[Restaurant Search]
        P --> Q[AI Recommendations]
        Q --> R[Map Display]
        R --> S[Business Details]
    end
```

## 👤 User Flow

```mermaid
flowchart TD
    A[User Visits App] --> B{Authenticated?}
    B -->|No| C[Login/Signup Page]
    B -->|Yes| D[Home Page]
    
    C --> E[Firebase Authentication]
    E --> F{Login Success?}
    F -->|No| C
    F -->|Yes| D
    
    D --> G[Get User Location]
    G --> H[Display Map & Categories]
    
    H --> I[User Selects Category]
    I --> J[Search Restaurants]
    J --> K[Display Results on Map]
    
    K --> L{User Action}
    L -->|Filter by Rating| M[Apply Rating Filter]
    L -->|Change Distance| N[Update Search Radius]
    L -->|Select Restaurant| O[Show Restaurant Details]
    L -->|AI Chat| P[Open AI Assistant]
    
    M --> K
    N --> J
    O --> Q[Restaurant Information]
    P --> R[AI Recommendations]
    
    R --> S[Location-Aware Suggestions]
    S --> T[Cultural Context]
    T --> U[Restaurant Recommendations]
```

## 🗺️ Roadmap

### Phase 1: Core Features ✅
- [x] User authentication with Firebase
- [x] Google Maps integration
- [x] Restaurant discovery via Google Places API
- [x] Basic filtering (rating, distance, category)
- [x] AI chat assistant with OpenRouter GPT-4o

### Phase 2: Enhanced User Experience 🚧
- [ ] Advanced search filters (price range, cuisine type, dietary restrictions)
- [ ] Restaurant reviews and ratings system
- [ ] User favorites and wishlist
- [ ] Restaurant details page with photos and menus
- [ ] Offline map support

### Phase 3: Social Features 📋
- [ ] User profiles and preferences
- [ ] Social sharing of restaurant discoveries
- [ ] Friend recommendations
- [ ] Restaurant check-ins
- [ ] Photo uploads and reviews

### Phase 4: AI Enhancement 📋
- [ ] Personalized recommendations based on user history
- [ ] Voice search integration
- [ ] Multi-language support (Yoruba, Igbo, Hausa)
- [ ] Cultural food education and stories
- [ ] Seasonal and festival-based recommendations

### Phase 5: Business Features 📋
- [ ] Restaurant owner dashboard
- [ ] Menu management system
- [ ] Reservation system integration
- [ ] Promotional campaigns
- [ ] Analytics and insights

### Phase 6: Mobile & Performance 📋
- [ ] Progressive Web App (PWA) features
- [ ] Mobile app development (React Native)
- [ ] Performance optimization
- [ ] Advanced caching strategies
- [ ] Real-time notifications

## 🤝 Contributing

We welcome contributions from the community! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- GDG
- Chowdeck
- Firebase for authentication and database services
- The African food community for inspiration and cultural context
- Contributors and testers who help improve the platform


**Yàkóyò** - Let's eat together! 🍽️