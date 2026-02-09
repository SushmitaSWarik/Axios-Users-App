const usersContainer = document.getElementById("users");

    async function fetchUsers() {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        console.log(response)  //{data: Array(10), status: 200, statusText: '', headers: r, config: {…}, …}

        const users = response.data;
        console.log(users);    //Array of objects->(10) [{…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}]
        usersContainer.innerHTML = "";

        users.forEach(user => {
          const card = document.createElement("div");
          card.className = "user-card";

          card.innerHTML = `
            <div class="name">${user.name}</div>
            <div class="email">${user.email}</div>
          `;

          usersContainer.appendChild(card);
        });

      } catch (error) {
        usersContainer.innerHTML = "Failed to load users ❌";
        console.error(error);
      }
    }

    fetchUsers();