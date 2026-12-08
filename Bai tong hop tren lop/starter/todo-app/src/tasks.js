const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  if (typeof title !== 'string') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmedTitle = title.trim();
  if (trimmedTitle.length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if (trimmedTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }

  const isValidDate = value => {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }
    const parts = value.split('-');
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);
    if (month < 1 || month > 12 || day < 1) {
      return false;
    }
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    const daysInMonth = [31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return day <= daysInMonth[month - 1];
  };

  if (due !== null && !isValidDate(due)) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }

  let maxId = 0;
  for (const item of list) {
    const match = typeof item.id === 'string' ? /^T(\d+)$/.exec(item.id) : null;
    if (match) {
      const num = Number(match[1]);
      if (num > maxId) {
        maxId = num;
      }
    }
  }

  const newTask = { id: 'T' + (maxId + 1), title: trimmedTitle, due, done: false };
  return [...list, newTask];
}
module.exports = { tasks, markDone, addTask };
