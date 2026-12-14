import { useContext } from "react";
import { GlobalContext } from "../../context";
import RecipeItem from "../../components/recipe-item";

export default function Home() {
  const { recipeList, loading } = useContext(GlobalContext);

  if (loading) return <div>Loading...Please wait!</div>;
  console.log("Recipe List Length:", recipeList.length);

  return (
    <div className="pt-2 pb-8 w-full flex flex-wrap justify-center gap-6">
      {recipeList && recipeList.length > 0 ? (
        recipeList.map((item) => <RecipeItem key={item.id} item={item} />)
      ) : (
        <div>
          <p className="lg:text-4xl text-xl text-center text-black font-extrabold">
            Nothing to show.Please search something
            </p>
        </div>
      )}
    </div>
  );
}