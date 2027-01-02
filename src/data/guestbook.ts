/** 방명록에서 숨길 글의 id. 글은 DB에 그대로 두고 화면에서만 뺀다. id는 /api/guestbook 응답에 있다. */
export const hiddenGuestbookIds: string[] = [
  "fe01676a-f0ee-4c87-85d0-5842274389e5", // 배포 확인용 시험 글
];

/** 이 시각부터 쓴 글만 칠판에 보인다. 칠판이 꽉 차면 새 시각으로 바꿔 빈 칠판에서 다시 시작한다. */
export const boardStartedAt = "2027-01-01T00:00:00Z";
