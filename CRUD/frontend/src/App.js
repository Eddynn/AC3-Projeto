import GlobalStyle from "./styles/global";
import styled from "styled-components";
import Form from "./components/Form";
import Grid from "./components/Grid";
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { ThemeProvider } from "styled-components";

const lightTheme = {
  body: "#f0f2f5",
  text: "#000",
  containerBg: "#fff",
};

const darkTheme = {
  body: "#121212",
  text: "#e1e1e1",
  containerBg: "#1e1e1e",
};

const Container = styled.div`
  width: 100%;
  max-width: 800px;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  `;

const Title = styled.h2`
  color: ${(props) => props.theme.text};
`;

function App() {
  const [users, setUsers] = useState([]);
  const [onEdit, setOnEdit] = useState(null);
  const [theme, setTheme] = useState("light");
  const themeToggler = () => {
    theme === "light" ? setTheme("dark") : setTheme("light");
  };

  const getUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8800");
      setUsers(res.data.sort((a, b) => (a.nome > b.nome ? 1 : -1)));
    } catch (error) {
      toast.error(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, [setUsers]);

  return (
      <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
      <Container>
        <Title>USUÁRIOS</Title>
        {}
        <button onClick={themeToggler} style={{cursor: 'pointer'}}>
          {theme === "light" ? "Modo Escuro 🌙" : "Modo Claro ☀️"}
        </button>
        
        <Form onEdit={onEdit} setOnEdit={setOnEdit} getUsers={getUsers} />
        <Grid users={users} setUsers={setUsers} setOnEdit={setOnEdit} />
      </Container>
      <ToastContainer autoClose={3000} position="bottom-left"/>
      <GlobalStyle />
    </ThemeProvider>
  );
}


export default App;
