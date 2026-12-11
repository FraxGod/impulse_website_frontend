const BOOKMARK_KEY = "guest_bookmarks";

export const getBookmarks = () => {
  return JSON.parse(localStorage.getItem(BOOKMARK_KEY)) || [];
};

export const addBookmark = (id) => {
  const bookmarks = getBookmarks();
  if (!bookmarks.includes(id)) {
    bookmarks.push(id);
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarks));
  }
};

export const removeBookmark = (id) => {
  const bookmarks = getBookmarks().filter(item => item !== id);
  localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarks));
};

export const isBookmarked = (id) => {
  return getBookmarks().includes(id);
};
