import { UserProvider } from '@/js/context/UserContext.jsx';
import Intro from '@/js/components/Intro.jsx';
import Main from '@/js/components/Main.jsx';

const Home = () => {
    const home = (
        <>
            <UserProvider>
                <Intro />
                <Main />
            </UserProvider>
        </>
    )
    return home;
};

export default Home;