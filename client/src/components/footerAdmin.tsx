
export default function Footer() {
  return (
    <footer className="py-2">
      <p className="text-center text-gray-500 text-sm">
        {'Copyright © '}
        <a
          href="https://material-ui.com/"
          className="text-gray-700 hover:underline"
        >
          Wine
        </a>{' '}
        {new Date().getFullYear()}
        {'.'}
      </p>
    </footer>
  );
}