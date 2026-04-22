const Loader = () => {
  return (
    <div style={styles.container}>
      <div style={styles.spinner}></div>
      <p>Loading...</p>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    color: "#fff",
  },
  spinner: {
    width: "40px",
    height: "40px",
    margin: "10px auto",
    border: "4px solid #fff",
    borderTop: "4px solid transparent",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
};

export default Loader;