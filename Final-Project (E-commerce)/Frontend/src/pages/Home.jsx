import HeroSlider from "../components/HeroSection";
import Category from "../components/Category"
import TodayDeal from "../components/TodayDeal"
import Brand from "../components/Brand";
import Gift from "../components/Gift";
import BestSellers from "../components/BestSeller";
import MostViewed from "../components/MostViewed";


function Home(){
    return (
        <>
        <HeroSlider/>
        <Category/>
        <TodayDeal/>
        <Gift/>
        <BestSellers/>
        <MostViewed/>
        <Brand/>
        </>
    )
}

export default Home;