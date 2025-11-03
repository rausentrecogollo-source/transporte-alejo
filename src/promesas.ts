function fetchData(): Promise<string> {
  return new Promise((resolve, reject) => {
    console.log("Cargando datos del servidor...");
    setTimeout(() => {
      if (Math.random() < 0.7) {
        resolve("Datos cargados correctamente");
      } else {
        reject("Error al cargar los datos");
      }
    }, 2000);
  });
}

fetchData()
  .then((mensaje) => console.log(mensaje))
  .catch((error) => console.log(error));

function tomarPedido(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Pedido recibido"), 1000);
  });
}

function prepararPedido(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.7) {
        resolve("Pedido en preparación");
      } else {
        reject("Error al preparar el pedido");
      }
    }, 2000);
  });
}

function entregarPedido(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Pedido entregado al cliente"), 1500);
  });
}

tomarPedido()
  .then((res) => {
    console.log(res);
    return prepararPedido();
  })
  .then((res) => {
    console.log(res);
    return entregarPedido();
  })
  .then((res) => console.log(res))
  .catch((err) => console.log(err));

function getUsers(): Promise<string[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["User1", "User2", "User3"]), 2000);
  });
}

function getPosts(): Promise<string[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Post1", "Post2", "Post3"]), 3000);
  });
}

Promise.all([getUsers(), getPosts()])
  .then(([users, posts]) => {
    console.log("Usuarios y publicaciones cargados correctamente");
    console.log("Usuarios:", users);
    console.log("Publicaciones:", posts);
  })
  .catch(() => console.log("Error al cargar datos"));

async function procesarPedido() {
  console.log("Inicio del proceso");
  try {
    const paso1 = await tomarPedido();
    console.log(paso1);
    const paso2 = await prepararPedido();
    console.log(paso2);
    const paso3 = await entregarPedido();
    console.log(paso3);
  } catch (error) {
    console.log("Hubo un problema en el pedido:", error);
  } finally {
    console.log("Fin del proceso");
  }
}

procesarPedido();

const pedidos = [procesarPedido(), procesarPedido(), procesarPedido()];

Promise.allSettled(pedidos).then((resultados) => {
  const completados = resultados.filter(r => r.status === "fulfilled").length;
  const fallidos = resultados.filter(r => r.status === "rejected").length;
  if (fallidos > 0) {
    console.log(`${fallidos} pedido(s) fallaron`);
  }
  console.log(`${completados} pedido(s) completados correctamente`);
});
