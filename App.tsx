
import React, { useState } from 'react';
import Header from './components/Header';
import MapComponent from './components/MapComponent';
import SellLandModal from './components/SellLandModal';
import PropertyDetailsSidebar from './components/PropertyDetailsSidebar';
import RecordListSidebar from './components/RecordListSidebar';
import Login from './components/Login';
import ProfilePage from './components/ProfilePage';
import DeveloperDashboard from './components/DeveloperDashboard';
import { Property, LatLng, VerificationStatus } from './types';
import { EyeSlashIcon } from './components/icons';
import Chatbot from './components/Chatbot/Chatbot';


// Some initial dummy data for demonstration with real LatLng for Narhe, Pune
const initialProperties: Property[] = [
  {
    id: 'prop1',
    ownerName: 'Ramesh Kumar',
    ownerContact: 'ramesh.k@example.gov.in',
    marketValue: 12000000, // in INR
    surveyNumber: 'SN-45/B',
    description: 'Prime agricultural land located in Narhe, Pune. Features excellent soil quality and access to irrigation facilities. Fully documented and free of any encumbrances.',
    area: [{lat: 18.465, lng: 73.818}, {lat: 18.466, lng: 73.820}, {lat: 18.464, lng: 73.821}, {lat: 18.463, lng: 73.819}],
    isForSale: true,
    saleDeedFile: 'SaleDeed_SN45B.pdf',
    taxReceiptFile: 'TaxReceipt_2024_SN45B.pdf',
    encumbranceCertificateFile: 'EC_SN45B.pdf',
    verificationStatus: 'verified',
  },
  {
    id: 'prop2',
    ownerName: 'Sunita Sharma',
    ownerContact: 'sunita.s@example.gov.in',
    marketValue: 18500000, // in INR
    surveyNumber: 'SN-102/A-1',
    description: 'Residential plot in a rapidly developing area. Approved for multi-story construction. Close proximity to main highway and local market.',
    area: [{lat: 18.460, lng: 73.815}, {lat: 18.461, lng: 73.816}, {lat: 18.460, lng: 73.817}, {lat: 18.459, lng: 73.816}],
    isForSale: false,
    saleDeedFile: 'SaleDeed_SN102A1.pdf',
    taxReceiptFile: 'TaxReceipt_2024_SN102A1.pdf',
    encumbranceCertificateFile: 'EC_SN102A1.pdf',
    verificationStatus: 'verified',
  },
   {
    id: 'prop3',
    ownerName: 'Vikram Singh',
    ownerContact: 'vikram.s@example.gov.in',
    marketValue: 8500000, // in INR
    surveyNumber: 'SN-78/C',
    description: 'Secluded, wooded area perfect for a small farmhouse or nature retreat. Rich in local flora and fauna.',
    area: [{lat: 18.468, lng: 73.814}, {lat: 18.469, lng: 73.815}, {lat: 18.468, lng: 73.816}],
    isForSale: false,
    saleDeedFile: 'SaleDeed_SN78C.pdf',
    taxReceiptFile: 'TaxReceipt_2024_SN78C.pdf',
    encumbranceCertificateFile: 'EC_SN78C.pdf',
    verificationStatus: 'rejected',
    rejectionReason: 'Boundary mismatch with official survey records.'
  }
];


const App: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isSellModalOpen, setSellModalOpen] = useState(false);
  const [isMapVisible, setMapVisible] = useState(true);
  const [isRecordListOpen, setRecordListOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [flyToCoords, setFlyToCoords] = useState<LatLng | undefined>(undefined);
  
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [currentUserRole, setCurrentUserRole] = useState<'user' | 'admin' | null>(null);
  const [currentView, setCurrentView] = useState<'map' | 'profile' | 'dashboard'>('map');

  const handleLogin = (username: string) => {
    const userRole = username.toLowerCase() === 'admin' ? 'admin' : 'user';
    setCurrentUser(username);
    setCurrentUserRole(userRole);
    
    if (userRole === 'user' && username === 'test') {
        // Add a test property for the logged in user for demonstration
        const testUserProperty: Property = {
            id: 'prop_test_user',
            ownerName: 'test',
            ownerContact: 'test.user@example.com',
            marketValue: 9500000,
            surveyNumber: 'SN-TEST/99',
            description: 'A test property assigned to the logged-in user for demonstrating the profile page functionality.',
            area: [{lat: 18.455, lng: 73.822}, {lat: 18.456, lng: 73.823}, {lat: 18.455, lng: 73.824}, {lat: 18.454, lng: 73.823}],
            isForSale: false,
            saleDeedFile: 'SaleDeed_TEST99.pdf',
            taxReceiptFile: 'TaxReceipt_2024_TEST99.pdf',
            encumbranceCertificateFile: 'EC_TEST99.pdf',
            verificationStatus: 'pending',
        };
        setProperties(prev => [...prev.filter(p => p.ownerName !== 'test'), testUserProperty]);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentUserRole(null);
    setCurrentView('map'); // Return to map view on logout
    setMapVisible(true);
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setIsLocating(true);
    setUserLocation(null); // Clear previous marker while fetching new one

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newCoords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserLocation(newCoords);
        setFlyToCoords(newCoords);
        if (!isMapVisible) setMapVisible(true);
        setCurrentView('map'); // Switch to map view when locating
        setIsLocating(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Could not retrieve your location. Please ensure location services are enabled and permissions are granted.");
        setIsLocating(false);
      }
    );
  };

  const handleAddProperty = (newPropertyData: Omit<Property, 'id' | 'ownerName' | 'isForSale' | 'verificationStatus' | 'rejectionReason'>) => {
    if (!currentUser) {
        alert("You must be logged in to register a property.");
        return;
    }
    const newProperty: Property = {
      ...newPropertyData,
      id: `prop${Date.now()}`, // Simple unique ID generation
      ownerName: currentUser,
      isForSale: false,
      verificationStatus: 'pending',
    };
    setProperties(prev => [...prev, newProperty]);
    setSellModalOpen(false);
    setMapVisible(true); // Show map after adding property
    setCurrentView('map');
    // Timeout to allow modal to close before sidebar opens
    setTimeout(() => {
        setSelectedProperty(newProperty); 
    }, 300);
  };

  const handleSelectProperty = (property: Property) => {
    setRecordListOpen(false); // Close list when an item is selected
    setCurrentView('map');
    setMapVisible(true);
    setSelectedProperty(property);
  };

  const handleCloseSidebar = () => {
    setSelectedProperty(null);
  };
  
  const handleOpenSellModal = () => {
    setSelectedProperty(null);
    setRecordListOpen(false);
    setSellModalOpen(true);
    setMapVisible(false); // Hide map when modal opens
  }

  const handleCloseModal = () => {
    setSellModalOpen(false);
    setMapVisible(true); // Show map when modal closes
  }
  
  const handleToggleRecordList = () => {
    if (currentView !== 'map') {
      setCurrentView('map');
      setMapVisible(true);
    }
    setRecordListOpen(prev => !prev);
  }

  const handleMarkForSale = (propertyId: string) => {
    setProperties(prev => prev.map(p => 
        p.id === propertyId ? { ...p, isForSale: !p.isForSale } : p
    ));
  }

  const handleUpdateVerification = (propertyId: string, status: VerificationStatus, reason?: string) => {
      setProperties(prev => prev.map(p => {
          if (p.id === propertyId) {
              return { ...p, verificationStatus: status, rejectionReason: reason || undefined };
          }
          return p;
      }));
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <main className="h-screen w-screen bg-slate-900 text-white relative overflow-hidden">
      <Header 
        currentUser={currentUser}
        currentUserRole={currentUserRole}
        onLogout={handleLogout}
        onSellClick={handleOpenSellModal}
        isMapVisible={isMapVisible}
        onToggleMapView={() => {
            if (currentView !== 'map') {
                setCurrentView('map');
                setMapVisible(true);
            } else {
                setMapVisible(!isMapVisible);
            }
        }}
        onToggleRecordList={handleToggleRecordList}
        onGetLocationClick={handleGetLocation}
        isLocating={isLocating}
        onProfileClick={() => {
            setCurrentView('profile');
            setMapVisible(false);
        }}
        onDashboardClick={() => {
            setCurrentView('dashboard');
            setMapVisible(false);
        }}
      />
      
      {currentView === 'profile' && (
        <ProfilePage
            currentUser={currentUser}
            properties={properties.filter(p => p.ownerName === currentUser)}
            onMarkForSale={handleMarkForSale}
            onBackToMap={() => {
                setCurrentView('map');
                setMapVisible(true);
            }}
        />
      )}
      
      {currentView === 'dashboard' && currentUserRole === 'admin' && (
        <DeveloperDashboard
            properties={properties}
            onUpdateVerification={handleUpdateVerification}
            onBackToMap={() => {
                setCurrentView('map');
                setMapVisible(true);
            }}
        />
      )}

      <div className={`absolute inset-0 pt-16 transition-opacity duration-300 ${currentView === 'map' ? 'opacity-100 z-10' : 'opacity-0 -z-10'}`}>
        {isMapVisible ? (
            <MapComponent
              properties={properties}
              onPropertySelect={handleSelectProperty}
              flyToCoords={flyToCoords}
              userLocation={userLocation}
            />
        ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-slate-400 p-4 text-center">
                <EyeSlashIcon className="h-16 w-16 mb-4 text-slate-500" />
                <h2 className="text-2xl font-bold">Map View Hidden</h2>
                <p className="mt-2">Click the eye icon in the header to show the map.</p>
            </div>
        )}
         <RecordListSidebar 
            properties={properties}
            isOpen={isRecordListOpen}
            onClose={() => setRecordListOpen(false)}
            onPropertySelect={handleSelectProperty}
          />

          <PropertyDetailsSidebar
            property={selectedProperty}
            onClose={handleCloseSidebar}
          />
      </div>

      <SellLandModal
        isOpen={isSellModalOpen}
        onClose={handleCloseModal}
        onAddProperty={handleAddProperty}
        currentUser={currentUser}
      />
      <Chatbot currentUserId={currentUser} />
    </main>
  );
};

export default App;
