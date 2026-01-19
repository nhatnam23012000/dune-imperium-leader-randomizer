import './SmallCaps.css';

function SmallCaps({ children }) {
  const text = children?.toString() || '';

  const transformText = (str) => {
    const result = [];
    let i = 0;

    while (i < str.length) {
      if (str[i] >= 'a' && str[i] <= 'z') {
        let streak = '';
        const startIndex = i;

        while (i < str.length && str[i] >= 'a' && str[i] <= 'z') {
          streak += str[i].toUpperCase();
          i++;
        }

        result.push(
          <span key={startIndex} className="small-cap">
            {streak}
          </span>
        );
      } else {
        result.push(str[i]);
        i++;
      }
    }

    return result;
  };

  return <>{transformText(text)}</>;
}

export default SmallCaps;
