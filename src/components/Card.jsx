import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaRegHeart, FaHeart, FaRegComment, FaShare } from "react-icons/fa";
import Buttons from "./Buttons";
import { useState } from "react";


function Card({ title, role, imgUrl, likeCount }) {

    const [count, setCount] = useState(likeCount);
    const [liked, setLiked] = useState(false);

    function clicked() {
        if (liked) {
            setCount(prev => prev - .1);
        } else {
            setCount(prev => prev + .1);
        }

        setLiked(prev => !prev);
    }

    return (
        <div className="bg-white rounded-2xl mx-auto my-3 flex flex-col justify-start items-center gap-3">

            <div className="relative bg-blue-500 w-full h-36 mb-7 p-1.5 rounded-t-2xl">
                <img src={imgUrl} className="w-34 inline-block border-4 border-blue-500 p-1 bg-white absolute left-1/2 -translate-x-1/2 translate-y-1/4 rounded-full aspect-square object-cover object-top" />
            </div>

            <h2 className="font-mono font-semibold text-center text-2xl mt-2 [word-spacing:-5px]">{title}</h2>
            <p className="text-[12px] text-center font-medium -mt-1 mb-1.5">{role}</p>

            <div className="flex justify-center items-center gap-4">
                <a href="www.facebook.com"> <FaFacebook className="text-blue-400 text-3xl" /> </a>
                <a href="www.twitter.com"> <FaTwitter className="text-blue-500 text-3xl" /> </a>
                <a href="www.instagram.com"> <FaInstagram className="text-pink-400 text-3xl" /> </a>
                <a href="www.youtube.com"> <FaYoutube className="text-red-600 text-3xl" /> </a>
            </div>

            <div className="md:flex gap-3">
                <Buttons title="Subscribe" />
                <Buttons title="Message" />
            </div>

            <div className="flex justify-center items-center gap-4 mt-1 mb-4 mx-2">
                <span className="flex justify-center items-center gap-1">
                    {liked ? <FaHeart onClick={clicked} className="text-red-600 cursor-pointer transition" /> : <FaRegHeart onClick={clicked} className="cursor-pointer transition" />} <span>{count}k</span>
                </span>

                <span className="w-0.5 h-4 bg-gray-400"></span>

                <span className="flex justify-center items-center gap-1">
                    <FaRegComment className="inline-block cursor-pointer transition hover:text-blue-500 hover:rotate-12" /> <span>20k</span>
                </span>

                <span className="w-0.5 h-4 bg-gray-400"></span>

                <span className="flex justify-center items-center gap-1">
                    <FaShare className="inline-block cursor-pointer transition hover:text-gray-600 hover:rotate-12" /> <span>12.4k</span>
                </span>
            </div>

        </div>
    )
}

export default Card


