import styled from "styled-components";
import { Link } from "react-router";

const Image = styled(Link)`
    background-image: ${props => props.theme.color.background.img};
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 100%;
    height: 350px;
`;

const Div1 = styled.div`
    width: 100%;
    max-width: 1000px;
    height: 100%; /* 배너 높이(350px)를 꽉 채워야 세로 중앙 정렬 가능 */
    padding: 0 20px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    justify-content: center; /* 세로 중앙 정렬 */
    align-items: flex-start; /* 왼쪽 정렬 */
`;

/* 상단 '공지사항' 알약 모양 뱃지 */
const BannerBadge = styled.span`
    display: inline-block;
    padding: 6px 16px;
    border-radius: 90px;
    background-color: ${props => props.theme.color.background.paper};
    border: 1px solid ${props => props.theme.color.divider};
    color: ${props => props.theme.color.text.default};
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
`;

/* 메인 큰 타이틀 */
const BannerTitle = styled.h1`
    font-size: 46px;
    font-weight: 800;
    color: ${props => props.theme.color.text.default};
    margin: 0 0 12px 0;
    line-height: 1.2;

    /* '공지사항' 부분만 파란색 계열로 강조 */
    span {
        color: ${props => props.theme.color.primary};
    }
`;

/* 서브 설명 문구 */
const BannerSubtitle = styled.p`
    font-size: 18px;
    color: ${props => props.theme.color.text.disabled};
    margin: 0 0 24px 0;
`;

/* 하단 짧은 보라색 가로선 */
const BannerDivider = styled.div`
    width: 48px;
    height: 3px;
    background-color: ${props => props.theme.color.primary};
    border-radius: 2px;
`;

function MainImage() {
    return (
        <Image to={"/notice"}>
            <Div1>
                <BannerBadge>공지사항</BannerBadge>
                <BannerTitle>
                    토론대난투 <span>공지사항</span>
                </BannerTitle>
                <BannerSubtitle>최신 소식과 중요한 안내사항을 확인해보세요!</BannerSubtitle>
                <BannerDivider />
            </Div1>
        </Image>
    );
}

export default MainImage;
