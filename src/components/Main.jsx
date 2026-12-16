import Layout from "@theme/Layout";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { IoIosReturnRight } from "react-icons/io";
import PartnersMainPage from "./PartnersOnHomePage";
import { news } from "../../content/HomeNews";
import { FaNewspaper } from "react-icons/fa";

// Only the most recent entries of content/HomeNews.js are shown on the homepage.
const LATEST_NEWS_COUNT = 5;

export default function Example() {
  return (
    <Layout>
      {/* FIRST CONTAINER HERE */}
      <div className="h-auto gradient-bg-light">
        <div className="flex flex-col justify-center items-center pt-12">
          <img
            className="w-full max-w-[90%] md:max-w-[85%] lg:max-w-[50%] xl:max-w-[50%]"
            src="img/realise-logo.png"
            alt="REALISE"
          />
        </div>
        <div className="extra-black-space"></div>
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">

        <div className="w-full flex flex-col md:flex-row md:justify-between mx-auto px-8">
          <div className="w-full">
            <p className="relative mt-6 text-justify text-lg leading-8 text-gray-600">
              <span>
                Welcome to the <b>RE</b>search on <b>A</b>na<b>L</b>ytics and <b>I</b>ntelligence for {" "} 
                <b>S</b>oftware <b>E</b>ngineering (REALISE) Lab!
              </span>
              <br />
              We are a dynamic and inclusive research group 
              at Concordia University, located in the vibrant city of Montréal.
              At REALISE, our mission is to help engineers build better software. We leverage the power of 
              data analytics and artificial intelligence to enhance software maintenance and evolution practices. 

              <span>
                Our current research focuses on:
                <ul className="list-disc ml-5">
                  <li><b>AI Development Agents</b></li>
                  <li><b>Software Performance Testing</b></li>
                  <li><b>Open-Source Software Development and Dependency Management</b></li>
                  <li><b>Maintenance and Reliability of AI-Based Systems</b></li>
                </ul>
              </span>

              Montréal, Canada’s second-largest city, is known for its innovation, culture, and academic excellence. 
              Concordia University is one of the top 100 universities under 50 years and has an exceptional Software Engineering program, currently ranked  <a href="https://csrankings.org/#/fromyear/2014/toyear/2025/index?soft&world" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">9th in the world</a>.

              We warmly welcome collaborations and partnerships. If you’d like to work with us, please <a href="/contact" className="text-blue-500 underline">get in touch</a>.
              <br/>
              For prospective graduate students, Concordia offers a strong research environment in Software Engineering. If you’re interested in joining our lab, please read the <a href="/apply" className="text-blue-500 underline">application instructions</a>.
            </p>
          </div>
        </div>

        <span className="block max-w-4xl mx-auto mt-4 mb-1 md:mt-8 md:mb-2 lg:mt-12 lg:mb-4 xl:mt-16 xl:mb-6 text-left hover:scale-105 duration-150">
          <div className="flex justify-center gap-2">
            <h2>Meet the Team</h2>
          </div>
        </span>
        <div className="flex justify-center my-4 px-8">
          <img
            src="img/group-pic-summer-2024.jpg"
            alt="Group Picture"
            className="w-full px- rounded-lg shadow-lg"
            onClick={() => window.location.href = '/team'}
          />
        </div>
        <div className="flex justify-center my-4 px-8">
          <img
            src="img/group-pic-summer-2025.jpeg"
            alt="Group Picture"
            className="w-full px- rounded-lg shadow-lg"
            onClick={() => window.location.href = '/team'}
          />
        </div>
        <div className="mt-16 relative mx-auto px-8">
          <span className="my-4 relative text-left mb-12 hover:scale-105 duration-150">
            <div className="flex justify-center gap-2">
              <h2>Latest News</h2>
            </div>
          </span>
          {news.slice(0, LATEST_NEWS_COUNT).map((item, index) => (
            <div
              className="my-4 relative text-left mb-12 hover:scale-105 duration-150"
              key={index}
            >
              <div className="flex items-start gap-3">
                <div>
                  <FaNewspaper size={25} />
                </div>
                <div className="text-sm">
                  <a href={item.href}>
                    <h2>{item.title}</h2>
                  </a>
                </div>
              </div>
              <p className="ml-10">{item.description}</p>
            </div>
          ))}
          {news.length > LATEST_NEWS_COUNT && (
            <div className="flex justify-center mb-16">
              <a href="/blog" className="text-blue-500 underline text-lg">
                See all news →
              </a>
            </div>
          )}
          <span className="my-4 relative text-left mb-12 hover:scale-105 duration-150">
            <div className="flex justify-center gap-2">
              <h1>Our Partners</h1>
            </div>
          </span>
          <PartnersMainPage />
        </div>
      </div>
    </Layout>
  );
}
