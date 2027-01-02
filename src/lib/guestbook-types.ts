/** 분필 선 하나. points는 x, y를 번갈아 적은 글씨판 좌표 */
export interface ChalkStroke {
  color: number;
  points: number[];
}

export interface GuestbookNote {
  name: string;
  /** 글자로 쓴 글. 분필로 쓴 글이면 빈 문자열 */
  message: string;
  strokes: ChalkStroke[];
  /** 글자 색 */
  color: number;
  /** 칠판에 붙인 자리. 왼쪽 위가 0, 오른쪽 아래가 1000 */
  x: number;
  y: number;
}

export interface GuestbookEntry extends GuestbookNote {
  id: string;
  /** ISO 시각 */
  at: string;
}

export const CHALKS = ["#FFFFFF", "#FBE3A1", "#F9C9D2", "#C9DEF6", "#CDEBDD"];
export const SLATE = { width: 600, height: 400 };
export const GUESTBOOK_NAME_MAX = 20;
export const GUESTBOOK_MESSAGE_MAX = 120;
/** 그림 하나에 찍을 수 있는 점의 수 */
export const CHALK_POINTS_MAX = 1500;
/** 글이 이만큼 붙으면 "꽉 찼어요"를 누를 수 있다 */
export const BOARD_FULL_MIN = 15;
