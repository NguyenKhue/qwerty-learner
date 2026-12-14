# Review kiến trúc Qwerty Learner (14/12/2026)

**Trạng thái:** Đã áp dụng xong bước 0–5 (xem mục 9). Luật hiện hành nằm ở `docs/architecture.md`; file này giữ lại lý do và hiện trạng lúc review. **Phạm vi:** `src/` (React) và `server/` (data server) trên nhánh `feat/study-modes`.

## 1. Hiện trạng bằng số

| Chỉ số                           | Giá trị                                                     |
| -------------------------------- | ----------------------------------------------------------- |
| File TS/TSX (không tính `.d.ts`) | 740, trong đó 167 file test                                 |
| Tổng số dòng                     | ~84 000 (16 000 là nội dung grammar, 6 800 là `resources/`) |
| Vòng lặp import                  | **0**                                                       |
| `tsc --noEmit`                   | 4 lỗi (`utils/mixpanel.ts`, `utils/trackEvent.ts`)          |
| `eslint .`                       | sạch                                                        |
| Unit test                        | 1 830 test, 169 file, **chạy hết trong ~6 giây**            |
| Commit của nhánh so với `master` | 315                                                         |

## 2. Điểm tốt, cần giữ

1. **Server đã chia lớp rõ:** `http.ts` (vận chuyển) → `procedures/*` (kiểm tra tham số) → `dictation/`, `speaking/`, `roleplay/` (service, nghiệp vụ) → `repo/*` (SQL). AI và công cụ ngoài nằm sau `providers/`.
2. **Một hợp đồng RPC duy nhất:** `src/data/contract.ts` định nghĩa mọi procedure. Client (`call()`) và server (`handlers`) đều lấy kiểu từ đó, và `registry.test.ts` bắt được procedure thiếu handler.
3. **Không có vòng lặp import**, có design system (`docs/design-system.md`, `components/ui`), test nhiều và nhanh.

Nền móng này ổn. Chỗ rối nằm ở **cách chia frontend** và **ranh giới giữa client và server**, không phải ở chất lượng từng file.

## 3. Vấn đề, xếp theo mức độ nguy hiểm khi tiếp tục thêm tính năng

### P1. Một tính năng nằm rải ở 5–7 thư mục (chia theo loại kỹ thuật, không theo tính năng)

| Tính năng             | Đang nằm ở                                                                                                                                          |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dictation             | `pages/Dictation` (6), `utils/dictation` (15), `store/dictation.ts`, `server/dictation`, `server/procedures/dictation.ts`, `server/repo/videos.ts`  |
| Lessons               | `pages/Lessons` (28), `lessons/` (nội dung), `utils/lessons` (8), `store/lessons.ts`, `data/speaking.ts`, `data/rolePlay.ts`, `data/lessonCheck.ts` |
| Grammar               | `pages/Grammar` (15), `grammar/` (nội dung), `utils/grammar` (5), `data/grammar.ts`, `server/grammar`                                               |
| Quiz / Recall / Match | `pages/X` + `utils/x` + `store/x.ts`                                                                                                                |

**Hệ quả:** muốn sửa một tính năng phải biết trước 5–7 chỗ. AI hay bỏ sót một chỗ, hoặc đặt code mới vào sai chỗ (thường là `utils/`), và không ai biết sửa file nào thì ảnh hưởng tính năng nào.

### P2. Server phụ thuộc vào code nội bộ của frontend

`server/` import từ `src/` **112 lần**, gồm cả code chạy được, không chỉ kiểu:

- `src/data/contract.ts` lấy kiểu từ `@/utils/db/record`, `@/utils/dictation/types`, `@/utils/detail/sidecar`, `@/utils/srs/scheduler`, `@/utils/db/personal-seed`.
- Server chạy logic của `src/utils/dictation/{captions,lyrics,normalize,sentences,result}`, `src/utils/srs/scheduler`, `src/utils/custom-dict/parse`, `src/utils/quiz/effect`…

**Hệ quả:** sửa một file trông như "util của frontend" có thể lặng lẽ đổi hành vi của server và dữ liệu trong SQLite. Đây là rủi ro lớn nhất cho chuyện "update làm hỏng web".

### P3. Phụ thuộc ngược chiều (lớp dưới import lớp trên)

- `utils/db/index.ts` → `pages/Typing/store` (và nó chứa **React hook** dùng jotai, nhưng lại nằm trong `utils`).
- `utils/db/review-record.ts` → `pages/Gallery-N/hooks/useErrorWords.ts`
- `utils/mixpanel.ts` → `pages/Typing/store/type.ts` (đây cũng là nguồn của 2 trong 4 lỗi `tsc`)
- `utils/verbs/sequencePlayer.ts` → `hooks/usePronunciation.ts`

### P4. Trang import ruột của trang khác

- `Dictation` → `Lessons/speech.tsx`, `Sentences/TypingLine.tsx`
- `Grammar` → `Lessons/ipa.tsx`, `Lessons/blocks`
- `ErrorBook` → `Typing/components/WordPanel/components/{Phonetic,Word/Letter}`

Sửa `Lessons` có thể làm hỏng `Grammar` và `Dictation` mà không có gì báo trước.

### P5. Giao diện gọi thẳng data server

30 lời gọi `call('…')` nằm trực tiếp trong 20 component (`Recorder.tsx`, `RolePlayChat.tsx`, `Dictation/index.tsx`, `Settings/Providers.tsx`…). Trạng thái loading, lỗi và thời gian chờ bị viết lại ở từng nơi, và không thể đổi cách lấy dữ liệu mà không sửa giao diện.

### P6. `utils/` và `store/` là "ngăn kéo chung"

- `utils/` có 30 thư mục con, trộn hàm chung (`clamp`, `shuffle`) với toàn bộ nghiệp vụ của từng tính năng (`srs`, `dictation`, `grammar`…) và cả hook React.
- `store/index.ts` chứa atom riêng của Typing (`currentChapterAtom`, `loopWordConfigAtom`, âm phím…) nhưng nằm ở phạm vi toàn cục. Typing còn có store thứ hai riêng (React context trong `pages/Typing/store`).

### P7. Code kế thừa từ upstream nằm lẫn với code mới

`Typing`, `Gallery-N`, `DonateCard`, `StarCard`, `FriendLinks`, `EnhancedPromotionModal`, `data/legacy`, `dexie` trong devDependencies.

⚠️ **Đáng chú ý:** `src/index.tsx` gọi `mixpanel.init('bdc49…')`. Đó là project Mixpanel của tác giả upstream, nên app của bạn (chạy local) có thể đang gửi sự kiện luyện gõ sang đó. `@vercel/analytics` cũng còn trong app.

### P8. Không có hàng rào tự động bảo vệ kiến trúc

- Không có luật lint nào chặn import sai lớp, nên P2–P4 sinh ra mà không ai biết.
- Pre-commit chạy `eslint . --fix` và `prettier --write .` trên **toàn repo**: chậm, và sửa cả file không liên quan.
- Không chạy `tsc` ở đâu cả (bằng chứng: đang có 4 lỗi mà vẫn commit được). CI chỉ chạy e2e trên `master`, dùng `npm` trong khi repo dùng `yarn`, và không chạy vitest.
- Vitest chỉ mất 6 giây, nên chặn mọi commit bằng test là rất rẻ.

### P9. Nhỏ hơn

- Thêm mỗi tính năng là phải sửa danh sách route trong `src/index.tsx` (124 dòng, toàn bộ route nằm ở đó).
- `server/http.ts` (518 dòng) tự định tuyến các endpoint không phải RPC bằng chuỗi `if`. Hiện vẫn chấp nhận được.
- Nội dung (grammar topics, lessons, `resources/dictionary.ts` 4 273 dòng) là file TS nằm lẫn với code. Ổn vì đã có test, nhưng nên gom về một chỗ.

## 4. Các phương án

|                                   | A. Giữ chia theo lớp, chỉ thêm luật lint | **B. Chia theo tính năng + lõi dùng chung (đề xuất)** | C. Monorepo (workspaces `packages/*`) hoặc FSD đầy đủ |
| --------------------------------- | ---------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| Độ phức tạp                       | Thấp                                     | Vừa                                                   | Cao                                                   |
| Chi phí chuyển                    | ~1 buổi                                  | 5–7 bước nhỏ, mỗi bước một commit                     | Lớn: build, alias, test đều phải đổi                  |
| Giải quyết P1 (rải rác)           | Không                                    | Có                                                    | Có                                                    |
| Giải quyết P2 (server ↔ client)   | Một phần                                 | Có (`src/core`)                                       | Có, cứng nhất                                         |
| Hợp với app một người, chạy local | Có                                       | Có                                                    | Quá tay                                               |

**Chọn B.** A không giải quyết được gốc rễ (P1). C đúng về lý thuyết nhưng đội chi phí build và công cụ lên mà app một người dùng, chạy local không cần tới. B đạt gần như cùng ranh giới với C, chỉ cần alias đường dẫn và luật lint.

## 5. Kiến trúc đích

```
src/
  app/                      # khởi động: main.tsx, routes.tsx, AppShell, DataGate, css toàn cục
  features/                 # MỖI TÍNH NĂNG MỘT THƯ MỤC, tự chứa
    dictation/
      index.ts              # API công khai DUY NHẤT: routes + những gì nơi khác được dùng
      routes.tsx            # route của tính năng (app/ gom lại)
      ui/                   # trang và component (từ pages/Dictation)
      api/                  # hook bọc call(): useVideo(), usePrepareVideo()… (từ các call() rời)
      model/                # atom jotai, hook trạng thái (từ store/dictation.ts)
      lib/                  # logic thuần + test, KHÔNG React (từ utils/dictation chỉ dùng ở client)
    lessons/ grammar/ typing/ study/ quiz/ recall/ match/ sentences/
    verbs/ email/ ipa/ my-sets/ dashboard/ analysis/ error-book/ gallery/ settings/
  shared/                   # dùng chung ở frontend, KHÔNG biết tính năng nào
    ui/                     # design system (từ components/ui) + component chung (IpaPhonetic, SentenceIpa…)
    speech/                 # đọc to, ghi âm, IPA: phần mà Lessons, Grammar, Dictation cùng dùng
    data/                   # rpc client, useLive, events
    hooks/  lib/            # useMediaQuery, clamp, shuffle, time…
  core/                     # dùng chung CLIENT + SERVER: TS thuần, không React/DOM/fetch
    contract.ts             # hợp đồng RPC (từ data/contract.ts)
    records.ts  srs/  dictation/  custom-dict/  …   # đúng những gì server đang import từ src/
  content/                  # dữ liệu tĩnh: grammar topics, lessons, dictionaries, irregular verbs…
server/                     # giữ cấu trúc hiện tại; chỉ được import @/core (và @/content khi cần)
```

### Luật phụ thuộc (mũi tên chỉ đi xuống)

```
app ──► features ──► shared ──► core
             │                    ▲
             └──► content ────────┘          server ──► core, content
```

1. `core/` không import gì ngoài `core/` (không React, jotai, DOM, `fetch`, `node:`).
2. `server/` chỉ import `@/core/*` và `@/content/*`; tuyệt đối không import `features/`, `shared/` hay `app/`.
3. `shared/` không import `features/` hay `app/`.
4. Một tính năng **không import ruột tính năng khác**. Nếu thật sự cần thì chỉ qua `features/x/index.ts`. Nếu hai tính năng cùng cần một thứ, chuyển thứ đó xuống `shared/` (hoặc `core/` nếu server cũng dùng).
5. Trong một tính năng: `ui → api, model → lib`; `lib/` không import React.
6. Component không gọi `call()` trực tiếp, chỉ gọi hook trong `api/`.

Các luật này được **máy kiểm tra** bằng `eslint-plugin-boundaries` (hoặc `no-restricted-imports` có sẵn cho luật 1–3), nên vi phạm sẽ hiện ngay trong editor và chặn commit. Đây là thứ giữ cho code vibecode không bị rối trở lại.

## 6. Luật phát triển (sẽ đưa vào `CLAUDE.md` sau khi bạn duyệt)

1. **Thêm tính năng:** tạo `src/features/<tên>/` với `index.ts` và `routes.tsx`; không thêm file vào `utils/`, `store/`, `pages/` cũ.
2. **Thêm procedure:** thêm vào `core/contract.ts` → handler trong `server/procedures/<miền>.ts` → hook trong `features/<x>/api/`. Chỉ **thêm**. Muốn đổi tên hay xoá procedure thì sửa mọi nơi gọi trong cùng commit.
3. **Đổi schema DB:** chỉ migration kiểu thêm, kèm test trong `schema.test.ts` / `migration.test.ts`.
4. **Logic có điều kiện** (chấm điểm, chia câu, lịch ôn SRS) nằm ở `lib/` hoặc `core/`, có test, không nằm trong component.
5. **Component quá ~300 dòng** thì tách ra.
6. **Cổng trước commit:** `tsc --noEmit` + `eslint` (chỉ file staged) + `vitest run`, tổng cộng dưới 20 giây.
7. **UI:** giữ nguyên luật design system hiện có.

## 7. Lộ trình chuyển dần (web luôn chạy được sau mỗi bước)

Mỗi bước là một commit, dùng `git mv` để giữ lịch sử, và phải qua `tsc` + `eslint` + `vitest` + mở thử các trang liên quan trước khi sang bước sau.

| Bước                                    | Việc                                                                                                                                                                                                          | Rủi ro                                                 |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| **0. Hàng rào** ✅                      | Sửa 4 lỗi `tsc`; thêm script `typecheck`; pre-commit chỉ chạy trên file staged và thêm `tsc` + `vitest`; thêm luật ranh giới ở mức _warn_ để đếm số vi phạm                                                   | Rất thấp                                               |
| **1. Tách `core/`** ✅                  | Chuyển `contract.ts` và đúng những file server đang import (record types, srs, dictation captions/lyrics/normalize…) vào `src/core`; server chỉ import `@/core`; bật luật 1–2 ở mức _error_                   | Thấp: chỉ đổi đường dẫn import, test bắt được          |
| **2. Gỡ phụ thuộc ngược** ✅            | Chuyển hook trong `utils/db` về `features/typing/api`; `useErrorWords` về tính năng của nó; sửa `mixpanel`                                                                                                    | Thấp                                                   |
| **3. Gỡ import chéo giữa các trang** ✅ | `Lessons/speech`, `Lessons/ipa`, các block dùng chung, `Sentences/TypingLine`, `Typing/…/Phonetic,Letter` → `shared/`                                                                                         | Vừa: cần mở thử Lessons, Grammar, Dictation, ErrorBook |
| **4. Chuyển từng tính năng** ✅         | Mỗi tính năng một commit: `pages/X` + `utils/x` + `store/x` → `features/x`, gom `call()` rời vào `api/`. Thứ tự: nhỏ trước (match, quiz, recall, verbs, email), lớn sau (dictation, grammar, lessons, typing) | Vừa, nhưng chia nhỏ được                               |
| **5. Dọn dẹp** ✅                       | `app/` (route theo tính năng), `content/`, gỡ code upstream không dùng, bật luật 4–6 ở mức _error_                                                                                                            | Thấp                                                   |

**Bước 0 đã xong:** `yarn typecheck` và `yarn verify` (typecheck + lint + test, ~18 giây); pre-commit chỉ format và lint file staged, rồi chạy typecheck và test; `eslint-plugin-boundaries` trong `.eslintrc.cjs`. Những luật mà code đang giữ được ở mức _error_: server không import UI hay store, `components/ui` không import app, `store`/nội dung không import UI. Còn 15 vi phạm ở mức _warn_: 8 ở `utils`/`data` (bước 2) và 7 import chéo giữa các trang (bước 3).

Bước 0–3 đã chặn được phần lớn nguy cơ "update làm hỏng web". Bước 4–5 làm dần, xen với việc thêm tính năng mới (tính năng mới viết thẳng theo cấu trúc đích).

## 8. Cần bạn quyết định

1. **Analytics:** gỡ Mixpanel (đang trỏ vào project của upstream) và Vercel Analytics?
2. **Code upstream không dùng** (DonateCard, StarCard, FriendLinks, EnhancedPromotionModal, Gallery-N cũ): xoá ở bước 5, hay giữ?
3. **Bắt đầu từ bước 0** ngay bây giờ?

## 9. Kết quả (14/12/2026)

| Commit     | Bước                                                                            |
| ---------- | ------------------------------------------------------------------------------- |
| `77e3f52d` | 0: hàng rào (typecheck, pre-commit, luật ranh giới)                             |
| `09641f44` | 1: `src/core`, gồm 27 file mà server dùng chung; server chỉ còn import `@/core` |
| `925523af` | 2: không còn tầng dưới import màn hình                                          |
| `0752d8b7` | 3: các trang không còn import ruột của nhau                                     |
| `e12857fc` | 4: 20 tính năng trong `src/features`; 30 lời gọi `call()` đi qua `api/`         |
| `b71eb63a` | 5: mỗi tính năng tự khai báo route; `src/app/routes.tsx` gắn chúng vào app      |

Sau khi chuyển: 0 vòng lặp import; mọi luật ranh giới ở mức _error_ và 0 vi phạm; 1 830 test pass; build web và server OK. Đã mở thử 30 route và các trang chi tiết (bài học, chủ điểm ngữ pháp, bộ từ) trên trình duyệt: không có lỗi console hay lỗi server mới.

**Khác so với đề xuất ở mục 5, kèm lý do:**

- **Không đổi tên tầng dùng chung thành `shared/`.** Giữ `components`, `hooks`, `store`, `data`, `utils`, vì `components.json` (shadcn), `docs/design-system.md` và CLAUDE.md đều trỏ vào `src/components/ui`. Phần riêng của từng tính năng đã rời các thư mục này, nên ở đó chỉ còn code dùng chung thật, và lint chặn chúng import tính năng.
- **Không gom nội dung vào `content/`.** `src/resources`, `src/grammar`, `src/lessons` là nơi các script `yarn …:build`, MCP server và skill `add-lesson` ghi vào. Đổi đường dẫn chỉ thêm rủi ro mà không làm ranh giới rõ hơn: lint đã coi ba thư mục này là một tầng "content".
- **Chưa xoá code upstream và analytics,** vì đang chờ bạn quyết định (mục 8).
