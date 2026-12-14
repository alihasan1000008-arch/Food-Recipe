
import { Link } from 'react-router-dom'

export default function RecipeItem({item}){
    return (
        <div className="flex flex-col w-full sm:w-[45%] lg:w-[22%] overflow-hidden p-3 bg-white/75 shadow-xl gap-2 border-2 rounded-2xl border-white">
            <div className="h-28 flex justify-center overflow-hidden items-center rounded-xl">
                <img
                    src={item?.image_url}
                    alt="recipe item"
                    className="block w-full h-full object-cover"
                />
            </div>

            <div>
                <span className="text-[10px] text-cyan-700 font-medium">
                    {item?.publisher}
                </span>

                <h3 className="font-bold text-base truncate text-black">
                    {item?.title}
                </h3>

                <Link
                    to={`/recipe-item/${item?.id}`}
                    className="text-[10px] p-2 px-4 mt-2 rounded-lg uppercase font-medium tracking-wider inline-block shadow-md bg-black text-white"
                >
                    Recipe Details
                </Link>
            </div>
        </div>
    )
}
