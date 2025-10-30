<!-- How to install dependencies. -->
-- To run this project  you have to install this dependencies for icon and google API
 **Google API** =  npm install @react-google-maps/api lucide-react
 **Icon** = npm install lucide-react

 <!-- How to run -->?
 To start project Write **npm run dev**  on terminal .

<!-- Find My Device Info  --> 
I built this project **Find My Device web app** by using  **Next.js  + (React)** and I use **Google Maps JavaScript API** in it .
This side will allow user to view list of devices and by selecting that device they can visualize its location on a map.

<!-- Flow and Structure of app  -->
first I make the header which displays the title “Find My Device”  with a “Remote Lock” button and user icon.

then Sidebar which lists all registered devices like *Pixel 6* or *MacBook Pro*  and The user can click a device name to view its details

When a device is clicked in the sidebar then The selected device data  passes to `<DeviceCard />`and 
   The map centers on the selected device’s coordinates.
In `<DeviceCard />` there is option in device for **Factory Reset** , when clicking on this it opens a confirmation dialog 
 

   <!-- Map displays -->
   on clicking the device Google Maps API loads and shows a marker for the active device and this map is interactive (zoom, drag, etc.)


<!-- Tech Stack -->
I built this project using **Next.js** for the frontend and **Google Maps API** to display realtime device locations.For styling, I used CSS and added icons using the React Icons library.
I  used React Hooks to manage state and component behavior.




