import { useNavigate, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import { BoardTable, BoardTd, BoardTh, BoardWrapper, PostContainer, PostPageHeader, PostTitle, Tr } from "../../../styles/PostStyles.tsx";
import Pagination from "../../../components/common/pagination/Pagination.tsx";
import replyApi from "../../../api/user/replyApi.ts";
import type { Reply } from "../../../types/reply.type.ts";

function MypageReplyList() {
    const navigate = useNavigate();
    // /category/:id
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const SIZE = 20;

    const [list, setList] = useState<Reply[]>([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const loadList = async () => {
            try {
                const result = await replyApi.mypageReplyList(page, SIZE);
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
                    내가 쓴 댓글 <small>총 {total}개의 글</small>
                </PostTitle>
            </PostPageHeader>

            <BoardWrapper>
                <BoardTable>
                    <thead>
                        <tr>
                            <BoardTh>글 번호</BoardTh>
                            <BoardTh>댓글</BoardTh>
                            <BoardTh $width={"18%"}>작성일</BoardTh>
                        </tr>
                    </thead>
                    <tbody>
                        {list.length === 0 && (
                            <tr>
                                <BoardTd colSpan={3}>아직 작성된 댓글이 없습니다.</BoardTd>
                            </tr>
                        )}
                        {list.map(item => (
                            <Tr key={item.id} onClick={() => navigate(`/post/${item.post.id}`)}>
                                <BoardTd>{item.post.id}</BoardTd>
                                <BoardTd className={"title-cell"}>{item.content}</BoardTd>
                                <BoardTd>
                                    {new Date(item.createdAt).toLocaleString("ko-KR", {
                                        year: "numeric",
                                        month: "2-digit",
                                        day: "2-digit",
                                    })}
                                </BoardTd>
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

export default MypageReplyList;