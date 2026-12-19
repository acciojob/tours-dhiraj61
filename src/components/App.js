import React, { useEffect, useState } from "react";
import "../styles/App.css"

const App = () => {
  const [tours,setTours] = useState([
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    name: "Mountain Adventure",
    price: 15000,
    info: "Experience the beauty of mountains with exciting trekking, camping, and nature walks. Explore breathtaking landscapes, peaceful valleys, green forests, and refreshing waterfalls. Enjoy beautiful sunrise views, delicious local food, and unforgettable adventures with your friends and family."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
    name: "Italy Vacation",
    price: 25000,
    info: "Discover the charm of Italy with its beautiful cities, historical monuments, stunning architecture, and delicious cuisine. Explore famous attractions, enjoy authentic Italian pizza and pasta, visit local markets, and experience the country's rich culture and unforgettable lifestyle."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    name: "Beach Paradise",
    price: 12000,
    info: "Escape your busy routine and relax on beautiful beaches with golden sand and crystal-clear water. Enjoy swimming, boating, exciting water sports, delicious seafood, and breathtaking sunsets. A perfect destination for families, couples, and friends looking for relaxation and adventure."
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    name: "Himalayan Trip",
    price: 18000,
    info: "Explore the magnificent Himalayas, surrounded by snow-covered mountains, beautiful valleys, and peaceful villages. Enjoy trekking, camping, mountain photography, and breathtaking sunrise views. Experience local culture, traditional food, and an unforgettable adventure away from busy city life."
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077",
    name: "Greece Tour",
    price: 30000,
    info: "Discover the beauty of Greece with stunning islands, blue oceans, white buildings, and historical landmarks. Explore charming villages, relax on beautiful beaches, enjoy traditional Greek cuisine, and experience breathtaking Mediterranean sunsets during your unforgettable holiday."
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390",
    name: "New York City",
    price: 45000,
    info: "Experience the excitement of New York City with its iconic skyscrapers, famous landmarks, shopping streets, and vibrant nightlife. Explore museums, beautiful parks, entertainment destinations, and delicious international cuisines while discovering the amazing lifestyle of this world-famous city."
  }
]);

  const [loading,setLoading] = useState(true);
  useEffect(()=>{
    const timeoutId = setTimeout(()=>{
      setLoading(false);
    },2000);
    return () => clearTimeout(timeoutId);
  },[]);

const [seeMoreID,setSeeMoreID] = useState("");
const [seeMore,setSeeMore] = useState(false);

    const handleSeeMoreID = (id) => {
      if(seeMore){
        setSeeMoreID("");
        setSeeMore(false);
      }else{
        setSeeMoreID(id);
        setSeeMore(true);
      }
    }

    const handleRemove = (id) => {
      let toursNew = tours.filter((tour)=>{
        return tour.id !== id;
      })
      setTours(toursNew);
    }

    const handleRefresh = () => {
      window.location.reload();
    }

    return(
      <main id="main">
        {loading ? (
          <h3>Loading...</h3>
        ) : (tours.length > 0 ? (tours.map((tourData)=>(
          <div className="card" key={tourData.id}>
            <img src={tourData?.image}/>
            <div><span>{tourData.name}</span> <span className="price">{tourData.price} Rs</span></div>
            <p>{seeMoreID === tourData.id ? tourData.info : tourData.info.slice(0,200)+"..."} <span style={{color:"blue"}} onClick={()=>handleSeeMoreID(tourData.id)}>{tourData.info.length > 200 ? (seeMoreID === tourData.id && seeMore ? "collapse" : "expand") : ""}</span></p>
            <button onClick={()=>handleRemove(tourData.id)}>Remove</button>
          </div>
        ))) : (
          <div>
            <h3>No tours left</h3>
            <button onClick={()=>handleRefresh()}>refresh</button>
          </div>
        ))}
      </main>
    )
}
export default App;