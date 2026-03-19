import css from "./SearchBox.module.css";

interface SearchBoxProps {
  onSubmit: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

function SearchBox({ onSubmit }: SearchBoxProps) {
  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search notes"
      onChange={onSubmit}
    />
  );
}

export default SearchBox;
