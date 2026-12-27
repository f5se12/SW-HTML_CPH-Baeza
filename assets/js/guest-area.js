document.addEventListener("DOMContentLoaded", () => {
	const guestCodes = { Malaga: "123", Baeza: "123" };
	const gate = document.getElementById("guest-gate");
	const form = document.getElementById("guest-login");
	const nameInput = document.getElementById("guest-name");
	const codeInput = document.getElementById("guest-code");
	const dashboards = {
		Malaga: document.getElementById("guest-malaga"),
		Baeza: document.getElementById("guest-baeza")
	};
	const signoutButtons = document.querySelectorAll(".guest-signout");
	const error = document.getElementById("guest-login-error");
	const coverEyebrow = document.getElementById("guest-cover-eyebrow");
	const coverTitle = document.getElementById("guest-cover-title");
	const coverDescription = document.getElementById("guest-cover-description");
	const brandCity = document.getElementById("guest-brand-city");
	const brandRegion = document.getElementById("guest-brand-region");

	if (!gate || !form || !nameInput || !codeInput || !dashboards.Malaga || !dashboards.Baeza || !error) return;

	form.addEventListener("submit", (event) => {
		event.preventDefault();
		const username = nameInput.value.trim();
		if (!guestCodes[username] || codeInput.value !== guestCodes[username]) {
			error.hidden = false;
			codeInput.value = "";
			codeInput.focus();
			return;
		}
		error.hidden = true;
		gate.hidden = true;
		Object.entries(dashboards).forEach(([city, dashboard]) => {
			dashboard.hidden = city !== username;
		});
		if (username === "Malaga") {
			document.body.classList.add("guest-theme-malaga");
			brandCity.textContent = "MÁLAGA";
			brandRegion.textContent = "· COSTA DEL SOL";
			coverEyebrow.textContent = "WELCOME TO MÁLAGA";
			coverTitle.innerHTML = "Your Málaga<br>visit starts here.";
			coverDescription.textContent = "A little city guide for your days by the Mediterranean.";
		} else {
			document.body.classList.remove("guest-theme-malaga");
			brandCity.textContent = "BAEZA";
			brandRegion.textContent = "· ANDALUCÍA";
			coverEyebrow.textContent = "WELCOME TO BAEZA";
			coverTitle.innerHTML = "Your Baeza<br>visit starts here.";
			coverDescription.textContent = "A little city guide for your time in Andalucía’s olive country.";
		}
		dashboards[username].querySelector("h2").focus();
		nameInput.value = "";
		codeInput.value = "";
	});

	signoutButtons.forEach((button) => {
		button.addEventListener("click", () => {
			dashboards.Malaga.hidden = true;
			dashboards.Baeza.hidden = true;
			document.body.classList.remove("guest-theme-malaga");
			brandCity.textContent = "BAEZA";
			brandRegion.textContent = "· ANDALUCÍA";
			coverEyebrow.textContent = "A LITTLE SPACE FOR OUR GUESTS";
			coverTitle.innerHTML = "Your Andalucía<br>visit starts here.";
			coverDescription.textContent = "Sign in to find your city guide, practical details and a few ideas for your time in the south.";
			gate.hidden = false;
			nameInput.focus();
		});
	});
});
