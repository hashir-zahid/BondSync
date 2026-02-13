import Link from "next/link";
import Header from "@/components/Header";

export default function Home() {
  return (

    <div className="text-center">
      <div className="p-4">
        <h1 className="text-3xl font-bold text-indigo-600">
          Welcome to BondSync!
        </h1>

        <p className="mt-4 text-lg text-center">
          <span className="block text-gray-700 font-semibold">
            This app is made to check the strength of your friendship 💙
          </span>

          <span className="block mt-2 text-gray-600">
            Answer fun questions, test your bond, and discover how well you really know your friend!
          </span>

          <span className="block mt-2 text-indigo-500 font-medium">
            Get ready for laughs, surprises, and maybe a little friendly competition 😄
          </span>
        </p>


        <Link
          href="/myQuestions"
          className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Let's Start
        </Link>
      </div>
    </div>

  );
}
