"use client"
import HeaderNavBar from '@/components/HeaderNavBar'
import Provider from './Provider'
import './globals.css'
import { Raleway } from 'next/font/google'
import { useEffect, useState } from 'react'
import { UserLocationContext } from '@/context/UserLocationContext'
import { SelectedBusinessContext } from '@/context/SelectedBusinessContext'


const raleway = Raleway({ subsets: ['latin'] })

const metadata = {
  title: 'welcome | Yàkóyò',
  description: 'Yàkóyò - Find amazing restaurants',
}

export default function RootLayout({ children }) {
 
  const [userLocation,setUserLocation]=useState([]);
  const [selectedBusiness,setSelectedBusiness]=useState([]);
  
  useEffect(()=>{
    getUserLocation();
  },[])
  const getUserLocation=()=>{
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function(pos){
          console.log("Location found:", pos)
          setUserLocation({
            lat:pos.coords.latitude,
            lng:pos.coords.longitude
          })
        },
        function(error){
          console.log("Location error:", error)
          // Fallback to Lagos, Nigeria if location is denied
          setUserLocation({
            lat: 6.5244,
            lng: 3.3792
          })
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        }
      )
    } else {
      console.log("Geolocation not supported")
      // Fallback to Lagos, Nigeria
      setUserLocation({
        lat: 6.5244,
        lng: 3.3792
      })
    }
  }
 
  return (
    <html lang="en">
      <body className={[raleway.className]} >
        <Provider>
          <SelectedBusinessContext.Provider value={{selectedBusiness,setSelectedBusiness}}>
          <UserLocationContext.Provider value={{userLocation,setUserLocation}}>
          <HeaderNavBar/>
             {children}
          </UserLocationContext.Provider>
          </SelectedBusinessContext.Provider>
        </Provider>
        </body>
    </html>
  )
}
