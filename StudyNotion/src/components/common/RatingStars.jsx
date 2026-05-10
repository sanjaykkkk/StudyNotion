import { useEffect } from "react";
import { useState } from "react";
import { TiStarFullOutline, TiStarHalfOutline, TiStarOutline } from "react-icons/ti";


function RatingStars({Review_Count, Star_Size}) {

    const [StarCount, setStarCount] = useState({
        full: 0,
        half: 0,
        empty: 0
    });

    useEffect(() => {
        const rating = Math.max(0, Math.min(5, Number(Review_Count) || 0));
        const wholeStars = Math.floor(rating);
        const hasHalfStar = Number.isInteger(rating) ? 0 : 1;

        setStarCount({
            full: wholeStars,
            half: hasHalfStar,
            empty: 5 - wholeStars - hasHalfStar
        });
    }, [Review_Count]);

    return (
        <div className="flex items-center gap-1 text-yellow-300">
            {
                [...new Array(StarCount.full)].map((_, index) => {
                    return <TiStarFullOutline key={index} size={Star_Size || 20} />
                })
            }
            {
                [...new Array(StarCount.half)].map((_, index) => {
                    return <TiStarHalfOutline key={index} size={Star_Size || 20} />
                })
            }
            {
                [...new Array(StarCount.empty)].map((_, index) => {
                    return <TiStarOutline key={index} size={Star_Size || 20} />
                })
            }
        </div>
    )
}

export default RatingStars

