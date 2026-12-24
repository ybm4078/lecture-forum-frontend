import { useNavigate,  useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import type { Post } from "../../../types/post.type.ts";
import postApi from "../../../api/user/postApi.ts";
import {
    BoardTable,
    BoardTd,
    BoardTh,
    BoardWrapper,
    CountBadge,
    CountItem,
    PostContainer,
    PostPageHeader,
    PostTitle,
    Tr,
} from "../../../styles/PostStyles.tsx";
import { LuMessageSquare } from "react-icons/lu";
import { GiCrossedSwords } from "react-icons/gi";
import Pagination from "../../../components/common/pagination/Pagination.tsx";

function MypagePostList() {
    const navigate = useNavigate();
    // /category/:id
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const SIZE = 20;

    const [list, setList] = useState<Post[]>([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const loadList = async () => {
            try {
                const result = await postApi.mypagePostList( page, SIZE);
                setList(result.list);
                setTotal(result.total);
            } catch (error) {
                console.log(error);
                alert("게시글 불러오는 중 오류가 발생되었습니다.");
            }
        };

        window.scrollTo({ top: 0, behavior: "smooth" });
        loadList().then(() => {});
    }, [page]);

    const onPageChange = (page: number) => {
        searchParams.set("page", page.toString());
        setSearchParams(searchParams);
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    내가 쓴 글 <small>총 {total}개의 글</small>
                </PostTitle>
            </PostPageHeader>

            <BoardWrapper>
                <BoardTable>
                    <thead>
                        <tr>
                            <BoardTh $width={"10%"}>번호</BoardTh>
                            <BoardTh>제목</BoardTh>
                            <BoardTh $width={"18%"}>작성일</BoardTh>
                            <BoardTh $width={"13%"}>조회수</BoardTh>
                        </tr>
                    </thead>
                    <tbody>
                        {list.length === 0 && (
                            <tr>
                                <BoardTd colSpan={4}>아직 작성된 게시글이 없습니다.</BoardTd>
                            </tr>
                        )}
                        {list.map(item => (
                            <Tr key={item.id} onClick={() => navigate(`/post/${item.id}`)}>
                                <BoardTd>{item.id}</BoardTd>
                                <BoardTd className={"title-cell"}>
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
                                </BoardTd>
                                <BoardTd>
                                    {new Date(item.createdAt).toLocaleString("ko-KR", {
                                        year: "numeric",
                                        month: "2-digit",
                                        day: "2-digit",
                                    })}
                                </BoardTd>
                                <BoardTd>{item.views}</BoardTd>
                            </Tr>
                        ))}
                    </tbody>
                </BoardTable>
            </BoardWrapper>

            <Pagination
                currentPage={page}
                totalPage={Math.ceil(total / SIZE)}
                onPageChange={onPageChange}
            />
        </PostContainer>
    );
}

export default MypagePostList;