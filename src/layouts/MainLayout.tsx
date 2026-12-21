import styled from "styled-components";
import MainHeader from "../components/layout/main/MainHeader.tsx";
import MainFooter from "../components/layout/main/MainFooter.tsx";
import { Outlet, useLocation } from "react-router";
import MainImage from "../components/layout/main/MainImage.tsx";

const LayoutWrapper = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
`;

const MainContainer = styled.main`
    flex: 1;
    width: 100%;
    max-width: 1000px;
    margin: 0 auto;
    padding: 40px 20px;
`;

function MainLayout() {
    const location = useLocation();
    const isHome = location.pathname === "/";

    return (
        <LayoutWrapper>
            <MainHeader />
            {isHome && <MainImage />}
            <MainContainer>
                <Outlet />
            </MainContainer>
            <MainFooter />
        </LayoutWrapper>
    );
}
export default MainLayout;
