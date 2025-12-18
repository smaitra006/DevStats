import axios from "axios";

const PROXY = (url) =>
  `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;

export const getSingleProfile = async (handles) => {
  const { github, leetcode, codeforces, codechef } = handles;

  const [gh, lc, cf, cc] = await Promise.allSettled([
    github ? axios.get(`https://api.github.com/users/${github}`) : null,
    leetcode
      ? axios.get(PROXY(`https://leetcode-stats-api.herokuapp.com/${leetcode}`))
      : null,
    codeforces
      ? axios.get(`https://codeforces.com/api/user.info?handles=${codeforces}`)
      : null,
    codechef
      ? axios.get(PROXY(`https://codechef-api.vercel.app/${codechef}`))
      : null,
  ]);

  const safeParse = (res) => {
    if (res.status === "fulfilled" && res.value?.data?.contents) {
      try {
        const content = res.value.data.contents;
        if (content.trim().startsWith("{") || content.trim().startsWith("["))
          return JSON.parse(content);
      } catch (e) {
        return null;
      }
    } else if (
      res.status === "fulfilled" &&
      res.value?.data &&
      !res.value.data.contents
    ) {
      return res.value.data;
    }
    return null;
  };

  return {
    github: gh.status === "fulfilled" ? gh.value?.data : null,
    leetcode: safeParse(lc),
    codeforces: cf.status === "fulfilled" ? cf.value?.data?.result?.[0] : null,
    codechef: safeParse(cc),
  };
};
