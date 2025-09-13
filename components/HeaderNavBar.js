"use client";
import { useAuth } from "../context/AuthContext";
import { UserLocationContext } from "../context/UserLocationContext";
import { SelectedBusinessContext } from "../context/SelectedBusinessContext";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState, useContext } from "react";
import { useRouter } from "next/navigation";

function HeaderNavBar() {
  const { currentUser, logout } = useAuth();
  const { userLocation } = useContext(UserLocationContext);
  const { setSelectedBusiness } = useContext(SelectedBusinessContext);
  const [profileClick, setProfileClick] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      setProfileClick(false)
    }, 6000)
  }, [profileClick == true])

  const handleSearch = async (query) => {
    if (!query.trim() || !userLocation) return;

    try {
      const response = await fetch(`/api/google-place?category=${encodeURIComponent(query)}&radius=5000&lat=${userLocation.lat}&lng=${userLocation.lng}`);
      const data = await response.json();
      
      if (data.product && data.product.results) {
        setSearchResults(data.product.results.slice(0, 5)); // Show top 5 results
        setShowResults(true);
      }
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleSearch(searchQuery);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    if (value.trim()) {
      handleSearch(value);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  };

  const selectSearchResult = (result) => {
    setSearchQuery(result.name);
    setShowResults(false);
    
    // Set the selected business to show on the map
    setSelectedBusiness(result);
    
    // Navigate to home page to show the map with the selected restaurant
    router.push('/');
    
    console.log('Selected restaurant:', result);
  };

  return currentUser && (
    <div className="flex items-center justify-between p-2 shadow-md relative">
      <div className="flex gap-7 items-center">
        <Link href="/">
          <h1 className="cursor-pointer hover:text-blue-500">YAKOYO</h1>
        </Link>
        <Image src="/logo.png" alt="logo" width={50} height={50} />
        <Link href="/">
          <h2 className="cursor-pointer hover:text-blue-500">Home</h2>
        </Link>
        <h2 className="cursor-pointer hover:text-blue-500">Favourite</h2>
      </div>
      
      {/* Search Bar */}
      <div className="relative w-[40%] hidden md:block">
        <form onSubmit={handleSearchSubmit}>
          <div className="bg-gray-100 p-[6px] rounded-md gap-3 flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-gray-500"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search restaurants, food, or places..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="bg-transparent outline-none w-full text-gray-700 placeholder-gray-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchResults([]);
                  setShowResults(false);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </form>

        {/* Search Results Dropdown */}
        {showResults && searchResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg z-50 mt-1 max-h-60 overflow-y-auto">
            {searchResults.map((result, index) => (
              <div
                key={index}
                onClick={() => selectSearchResult(result)}
                className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">{result.name}</h3>
                    <p className="text-xs text-gray-500">{result.vicinity}</p>
                    {result.rating && (
                      <div className="flex items-center space-x-1 mt-1">
                        <span className="text-yellow-400">⭐</span>
                        <span className="text-xs text-gray-600">{result.rating}</span>
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-blue-500 font-medium">
                    View on Map
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results Message */}
        {showResults && searchResults.length === 0 && searchQuery.trim() && (
          <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg z-50 mt-1 p-3">
            <p className="text-gray-500 text-sm">No restaurants found for "{searchQuery}"</p>
          </div>
        )}
      </div>

      <div>
        {currentUser ? (
          <>
            <div
              onClick={() => setProfileClick(!profileClick)}
              className="rounded-full cursor-pointer hover:border-[2px] border-blue-500 w-10 h-10 bg-blue-500 flex items-center justify-center text-white font-bold"
            >
              {currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : currentUser.email.charAt(0).toUpperCase()}
            </div>
            {profileClick ? (
              <div className="absolute bg-white p-3 shadow-md border-[1px] mt-2 z-30 right-4">
                <h2
                  className="cursor-pointer hover:text-blue-500 hover:font-bold"
                  onClick={() => logout()}
                >
                  Logout
                </h2>
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );
}

export default HeaderNavBar;