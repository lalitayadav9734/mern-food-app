import React, { useEffect, useState } from 'react'
import axios from 'axios';
import '../../styles/reels.css'
import ReelFeed from "../../assets/components/ReelFeed";
import UserRegister from "../auth/UserRegister"; // import your register form

const Home = () => {
    const [videos, setVideos] = useState([]);
    const [showRegister, setShowRegister] = useState(true); // show register first

    // Fetch videos (only needed when showing ReelFeed)
    useEffect(() => {
        if (!showRegister) { // fetch videos only after register
            axios.get("http://localhost:3000/api/food", { withCredentials: true })
                .then(response => setVideos(response.data.foodItems))
                .catch(() => { /* optionally handle error */ })
        }
    }, [showRegister]);

    // Like video
    async function likeVideo(item) {
        const response = await axios.post(
            "http://localhost:3000/api/food/like",
            { foodId: item._id },
            { withCredentials: true }
        );

        setVideos(prev =>
            prev.map(v =>
                v._id === item._id
                    ? { ...v, likeCount: response.data.like ? v.likeCount + 1 : v.likeCount - 1 }
                    : v
            )
        );
    }

    // Save video
    async function saveVideo(item) {
        const response = await axios.post(
            "http://localhost:3000/api/food/save",
            { foodId: item._id },
            { withCredentials: true }
        );

        setVideos(prev =>
            prev.map(v =>
                v._id === item._id
                    ? { ...v, savesCount: response.data.save ? v.savesCount + 1 : v.savesCount - 1 }
                    : v
            )
        );
    }

    // Switch from Register form to ReelFeed
    const handleRegistered = () => setShowRegister(false);

    return (
        <>
            {showRegister ? (
                <UserRegister onRegister={handleRegistered} /> // show form first
            ) : (
                <ReelFeed
                    items={videos}
                    onLike={likeVideo}
                    onSave={saveVideo}
                    emptyMessage="No videos available."
                />
            )}
        </>
    )
}

export default Home;
