import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 px-6 text-center">
      <p className="text-sm font-mont font-semibold tracking-widest text-zinc-400 mb-3">404</p>
      <h1 className="text-2xl font-bold text-zinc-900 mb-2">찾으시는 페이지가 없습니다.</h1>
      <p className="text-sm text-zinc-500 mb-8 max-w-sm">
        주소가 변경되었거나 삭제된 페이지입니다.
      </p>
      <Link
        to="/"
        className="bg-zinc-900 text-white px-7 py-3 rounded-lg text-sm font-semibold hover:bg-zinc-800 transition-colors"
      >
        홈으로 이동
      </Link>
    </div>
  );
}
