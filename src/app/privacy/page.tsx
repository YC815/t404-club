import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { club, links } from "@/content/site";

export const metadata: Metadata = {
  title: "隱私權政策",
  description: `${club.name}社群管理工具的隱私權政策與資料刪除說明。`,
};

const updated = "2026-12-21";
const handle = "t404.cc";

const zh = [
  {
    title: "這份政策涵蓋什麼",
    body: [
      `本社（${club.name}）使用自建的社群管理工具「t404」，透過 Meta 提供的 Instagram API 管理本社自己的 Instagram 帳號 @${handle}。這個工具只服務本社帳號，不提供給其他人登入或使用。`,
    ],
  },
  {
    title: "我們取得哪些資料",
    body: [
      "本社帳號的貼文與影片成效數據，例如觀看次數、觸及、按讚、分享、收藏、平均觀看時間。",
      "其他使用者在本社貼文下的公開留言，包括留言者的使用者名稱、留言內容與時間。",
      "我們不取得密碼、私人訊息內容、聯絡方式或任何其他帳號的非公開資料。",
    ],
  },
  {
    title: "資料的用途",
    body: [
      "分析哪些內容對觀眾有幫助，用來改進之後的影片題材與拍攝方式。",
      "整理留言中的問題，由社團幹部確認後回覆。",
      "分析過程會使用 AI 服務（Anthropic Claude）協助整理，只送出分析所需的貼文數據與留言文字。",
      "資料不會出售、不會用於廣告投放，也不會提供給本社以外的第三方。",
    ],
  },
  {
    title: "保存方式與期限",
    body: [
      "資料存放在社團幹部管理的電腦上，不公開上傳。",
      "留言資料保存最多 12 個月，之後刪除；統計後的匯總數據（不含使用者名稱）可能長期保留。",
    ],
  },
];

const deletion = [
  `寄信到 ${links.email}，或私訊 Instagram @${handle}，寫明你的 Instagram 使用者名稱並說明要刪除資料。`,
  "我們會在 30 天內刪除與該使用者名稱相關的所有留言紀錄，並回覆確認。",
  "你也可以直接在 Instagram 刪除自己的留言；下一次資料更新時，我們保存的紀錄會一併移除。",
];

const en = [
  `This policy covers "t404", an internal tool used by ${club.englishName} to manage its own Instagram account @${handle} through the Instagram API. The tool is not offered to anyone else.`,
  "Data we access: performance metrics of our own posts, and public comments left on our posts (commenter username, comment text, timestamp). We do not access passwords, private messages, or non-public data of other accounts.",
  "How we use it: to learn which content helps our audience, and to prepare replies to comments, which a club officer reviews before posting. An AI service (Anthropic Claude) helps summarize the data. We never sell the data, use it for advertising, or share it with other third parties.",
  "Storage: data is kept on a computer managed by club officers. Comment data is deleted after at most 12 months.",
  `Data deletion: email ${links.email} or send a DM to @${handle} with your Instagram username. We delete all records tied to that username within 30 days and confirm by reply.`,
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="flex-1 px-6 pt-28 pb-24 sm:px-10 lg:px-16">
        <article className="mx-auto max-w-3xl">
          <header className="border-b border-border pb-12">
            <p className="label-mono">隱私權政策</p>
            <h1 className="display-tight mt-4 text-[clamp(1.75rem,4.5vw,3.25rem)]">
              社群管理工具隱私權政策
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              最後更新：{updated}
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline"
            >
              <span aria-hidden="true">←</span> 回首頁
            </Link>
          </header>

          {zh.map((section) => (
            <section key={section.title} className="mt-12">
              <h2 className="text-xl font-medium">{section.title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                {section.body.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          ))}

          <section id="data-deletion" className="mt-12 scroll-mt-24">
            <h2 className="text-xl font-medium">如何刪除你的資料</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted-foreground">
              {deletion.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          </section>

          <section lang="en" className="mt-16 border-t border-border pt-12">
            <h2 className="text-xl font-medium">Privacy Policy (English)</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              {en.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
