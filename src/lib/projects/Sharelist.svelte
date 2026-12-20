<article>
	<p class="summary">
		A web app for shared checklists with a price on every line. Anyone with the link can add items,
		edit costs and check things off together, and everyone sees the changes as they happen. It is
		live at <a href="https://sharelist.almiskeen.com">sharelist.almiskeen.com</a>.
	</p>
	<figure>
		<img
			src="/sharelist/home.jpg"
			alt="Sharelist home page on a green background, with the headline Lists that add up, a form to name a new list and a sample grocery list printed like a receipt"
			width="1200"
			height="900"
		/>
		<figcaption>The home page. The sample receipt prints itself line by line.</figcaption>
	</figure>

	<h2>Why I made it</h2>
	<p>
		When people plan an event or a get-together, it is often unclear what is needed and what is
		still left to get, and items end up missing. I made Sharelist to keep everyone in the loop, so
		every item is accounted for. It is made for families and friends.
	</p>

	<h2>What it does</h2>
	<p>
		Each list looks like a till receipt. Every item has a cost, and the bottom of the receipt adds
		up the total, what has been checked off and what is still to get. There is no sign-up: you
		create a list, copy its link and send it. The first time someone opens it, they pick a name,
		which then shows next to the items they check off.
	</p>
	<figure>
		<img
			src="/sharelist/list.jpg"
			alt="A shared list called Weekend camping trip with six items and their costs, three checked off with Ali's name beside them, and the totals at the bottom"
			width="1200"
			height="900"
			loading="lazy"
		/>
		<figcaption>
			Checked items show who checked them, and the totals update straight away.
		</figcaption>
	</figure>
	<figure class="narrow">
		<img
			src="/sharelist/phone.jpg"
			alt="The same list on a phone, with two people's initials at the top showing who has it open"
			width="780"
			height="1688"
			loading="lazy"
		/>
		<figcaption>On a phone. The circles at the top show who has the list open.</figcaption>
	</figure>
	<figure>
		<img
			src="/sharelist/log.jpg"
			alt="Change log listing each item Ali added and checked off, with the date and time of each change"
			width="1200"
			height="900"
			loading="lazy"
		/>
		<figcaption>The change log records every edit and who made it.</figcaption>
	</figure>
	<p>
		A list can use any of 12 currencies, and the suggested one comes from the country the visitor is
		in. Lists can be exported as a spreadsheet or as a PDF.
	</p>

	<h2>How it works</h2>
	<p>
		I built Sharelist with AI tools and kept it small: the server is a single Node.js file with no
		outside packages.
	</p>
	<ul>
		<li>
			<strong>Live updates:</strong> every open list keeps a connection to the server (Server-Sent Events),
			which sends each change to everyone viewing it.
		</li>
		<li>
			<strong>Offline use:</strong> the app's files are stored on the device, and edits made without
			a connection are sent once it comes back.
		</li>
		<li>
			<strong>Storage:</strong> lists are saved to one file, written so that a crash can never leave
			it half finished.
		</li>
		<li>
			<strong>Names:</strong> each person's name is kept in an encrypted cookie, so it cannot be read
			or changed without the server's key.
		</li>
		<li>
			<strong>Exports:</strong> the PDF is drawn in the browser so Arabic and other scripts come out
			right, and its text can still be selected. Spreadsheet cells that start like a formula are escaped
			so they cannot run.
		</li>
		<li>
			<strong>Limits:</strong> one visitor can create up to 20 lists an hour, so a script cannot fill
			the disk.
		</li>
	</ul>

	<h2>Where it runs</h2>
	<p>
		It runs on Fly.io, on one always-on server with its own disk, which keeps the lists and the live
		connections in one place.
	</p>
</article>
