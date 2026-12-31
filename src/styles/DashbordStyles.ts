import styled from "styled-components";

export const StatGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin: 12px 0;
`;

export const StatCard = styled.div`
    background-color: rgba(15, 23, 42, 0.45); /* 카드 내부보다 한 톤 어두운 배경 */
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

export const StatLabel = styled.span`
    font-size: 13px;
    color: #94a3b8;
    font-weight: 500;
`;

export const StatValue = styled.div<{ $variant?: "active" | "deleted" }>`
    font-size: 24px;
    font-weight: 700;
    color: ${({ $variant }) => {
        if ($variant === "active") return "#34d399"; /* 답변완료 뱃지와 톤을 맞춘 민트/그린 */
        if ($variant === "deleted") return "#f87171"; /* 탈퇴 강조용 소프트 레드 */
        return "#f8fafc"; /* 총 사용자는 깔끔한 화이트 */
    }};

    span {
        font-size: 14px;
        font-weight: 400;
        color: #94a3b8;
        margin-left: 4px;
    }
`;

