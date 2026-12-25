export default {
  layout: "layouts/post.njk",
  permalink(data) {
    return `${this.diaryPermalink(data.page)}`;
  },
};
