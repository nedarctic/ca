import { TiStarFullOutline } from "react-icons/ti";

export function Stars({ number_of_stars }: { number_of_stars: number }) {

    return (
        <ul className="flex space-x-1">
            {
                new Array(number_of_stars).map(() => <li><TiStarFullOutline size={20} className="text-yellow-400" /></li>)
            }
        </ul>
    );
}