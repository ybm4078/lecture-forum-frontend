import styled from "styled-components";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import type { Post } from "../types/post.type.ts";
import { CategoryState, type Category } from "../types/category.type.ts"; // 경로에 맞게 수정
import postApi from "../api/user/postApi.ts";
import categoryApi from "../api/user/categoryApi.ts"; // 카테고리 조회 API 경로에 맞게 수정
import {
    BoardTable,
    BoardTd,
    BoardWrapper,
    CountBadge,
    CountItem,
    PostContainer,
    PostPageHeader,
    PostTitle,
} from "../styles/PostStyles.tsx";
import { LuMessageSquare } from "react-icons/lu";
import { GiCrossedSwords } from "react-icons/gi";

const Image = styled.div`
    background-image: ${props => props.theme.color.background.img};
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    width: 100%;
    height: 300px;
    margin-top: -50px;
`;

// 각 카테고리 섹션에 담길 데이터 타입
interface CategorySection {
    category: Category;
    posts: Post[];
    total: number;
}

function HomePage() {
    const [sections, setSections] = useState<CategorySection[]>([]);

    useEffect(() => {
        const loadHomeData = async () => {
            try {
                // 1. 전체 카테고리 목록 조회 (반환 구조에 따라 res 또는 res.list로 조정)
                const categories: Category[] = await categoryApi.fetchCategoryList();

                // 2. ACTIVE 상태인 카테고리만 필터링
                const activeCategories = categories.filter(
                    cat => cat.status === CategoryState.ACTIVE,
                );

                // 3. 활성 카테고리별로 최신글 5개씩 동시 요청
                const results = await Promise.all(
                    activeCategories.map(async category => {
                        const res = await postApi.fetchPostList(category.id, 1, 5);
                        return {
                            category,
                            posts: res.list,
                            total: res.total,
                        };
                    }),
                );

                setSections(results);
            } catch (error) {
                console.error(error);
                alert("데이터를 불러오는 중 오류가 발생되었습니다.");
            }
        };

        window.scrollTo({ top: 0, behavior: "smooth" });
        loadHomeData();
    }, []);

    return (
        <PostContainer>
            <Image />

            {sections.map(({ category, posts, total }) => (
                <div key={category.id} style={{ marginBottom: "48px" }}>
                    <PostPageHeader>
                        <PostTitle>
                            {category.name} <small>총 {total}개의 글</small>
                        </PostTitle>
                        {/* 전체 게시글 목록으로 이동하는 경로에 맞게 수정 */}
                        <Link to={`/category/${category.id}`}>더보기 +</Link>
                    </PostPageHeader>

                    <BoardWrapper>
                        <BoardTable>
                            {/* <thead> 제거 */}
                            <tbody>
                                {posts.length === 0 ? (
                                    <tr>
                                        <BoardTd colSpan={3}>
                                            아직 작성된 게시글이 없습니다.
                                        </BoardTd>
                                    </tr>
                                ) : (
                                    posts.map(item => (
                                        <tr key={item.id}>
                                            {/* 제목 영역이 남은 공간을 모두 차지하도록 */}
                                            <BoardTd className={"title-cell"}>
                                                <Link to={`/post/${item.id}`}>
                                                    {item.title}
                                                    {item._count && (
                                                        <CountBadge>
                                                            <span>(</span>
                                                            <CountItem $color="#3B82F6">
                                                                <LuMessageSquare size={14} />
                                                                {item._count.replies}
                                                            </CountItem>
                                                            <span>/</span>
                                                            <CountItem $color="#EF4444">
                                                                <GiCrossedSwords size={14} />
                                                                {item._count.votes}
                                                            </CountItem>
                                                            <span>)</span>
                                                        </CountBadge>
                                                    )}
                                                </Link>
                                            </BoardTd>
                                            {/* 작성자 및 작성일만 심플하게 표시 */}
                                            <BoardTd style={{ width: "15%", textAlign: "center" }}>
                                                {item.user?.nickname}
                                            </BoardTd>
                                            <BoardTd style={{ width: "15%", textAlign: "center" }}>
                                                {new Date(item.createdAt).toLocaleString("ko-KR", {
                                                    month: "2-digit",
                                                    day: "2-digit",
                                                })}
                                            </BoardTd>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </BoardTable>
                    </BoardWrapper>
                </div>
            ))}
        </PostContainer>
    );
}

export default HomePage;
