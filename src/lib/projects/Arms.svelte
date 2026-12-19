<article>
	<p class="summary">
		A pair of thin sliding arms that hold the bucket drum digger on a mining robot. They extend when
		the robot deploys, then lock at a set length.
	</p>
	<figure>
		<img
			src="/Designs-12.jpg"
			alt="CAD render of two extended metal arms, joined by a rod at one end and holding a bucket drum at the other"
			width="1500"
			height="747"
		/>
		<figcaption>Both arms extended, with the drum and its motor between them.</figcaption>
	</figure>

	<h2>The problem</h2>
	<p>
		The arms were made for the Utah Student Robotics team's 2019 to 2020 robot, which placed 2nd
		nationally in NASA's Robotic Mining Competition (RMC), also called Lunabotics. The competition
		limits how big a robot can be at the start. The <a href="/work/bucket">bucket drum digger</a> needed
		to reach past that limit once the robot was deployed.
	</p>
	<p>
		The arms had to be as thin as possible to fit within the robot's specifications, and still be
		strong enough to take very large forces.
	</p>

	<h2>The design</h2>
	<p>
		Each arm is a passive slider: an inner arm that slides inside an outer one. A spring-loaded pin
		on the inner arm moves along a slot in the outer arm. At the right distance the pin locks, which
		keeps the arm at its ideal length.
	</p>
	<figure>
		<img
			src="/extendable-arms/render-arm.jpg"
			alt="CAD render of one arm, with the inner arm slid out and a pin with a pull ring at the end of the slot"
			width="1500"
			height="878"
			loading="lazy"
		/>
		<figcaption>One arm, extended. The pin sits at the end of the slot.</figcaption>
	</figure>
	<figure>
		<img
			src="/extendable-arms/render-other-side.jpg"
			alt="CAD render of the arms from the opposite side, showing the gearbox that connects to the drum"
			width="1500"
			height="778"
			loading="lazy"
		/>
		<figcaption>The other side, with the gearbox that meets the drum.</figcaption>
	</figure>
	<figure>
		<img
			src="/extendable-arms/render-robot.jpg"
			alt="CAD render of the full six-wheeled robot, with the arms holding the drum out in front"
			width="1037"
			height="885"
			loading="lazy"
		/>
		<figcaption>
			The arms on the full robot design, which drives on a <a href="/work/carbon"
				>carbon fiber rocker-bogie</a
			>.
		</figcaption>
	</figure>

	<h2>The build</h2>
	<div class="gallery">
		<figure>
			<img
				src="/extendable-arms/assembly.jpg"
				alt="Arms, drum and motors being put together on a crowded workbench"
				width="787"
				height="979"
				loading="lazy"
			/>
			<figcaption>Putting the arms and drum together.</figcaption>
		</figure>
		<figure>
			<img
				src="/extendable-arms/robot.jpg"
				alt="Built robot on a workshop floor, with its metal arms extended and the drum in front"
				width="787"
				height="979"
				loading="lazy"
			/>
			<figcaption>The arms mounted on the robot.</figcaption>
		</figure>
	</div>
	<figure>
		<video
			src="/extendable-arms/dig-test.mp4"
			poster="/extendable-arms/dig-test.jpg"
			aria-label="Two people holding the arms at an angle while the drum digs into a wooden box of fine, dusty material"
			width="1080"
			height="1080"
			preload="none"
			muted
			controls
			playsinline
		></video>
		<figcaption>Testing the prototype in a box of regolith.</figcaption>
	</figure>
</article>
