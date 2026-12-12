<article>
	<p class="summary">
		A six-propeller drone designed to grab onto a power line, switch off its motors and recharge
		from the line. Compared with the version before it, it grips six times faster and collects over
		120 times more power.
	</p>
	<p>
		This was my senior design project at the University of Utah. I worked on it with Adam Lundgren,
		Glen Greager, Tyler Jackson, Cody Ashdown, David Robison, Jesse Crossley and Dr. Mark A. Minor.
	</p>
	<figure>
		<img
			src="/gghgfhf.jpg"
			alt="Drone with a blue and black gripper on top, flying next to a cable strung across a lab"
			width="750"
			height="533"
		/>
		<figcaption>The drone flying next to a test line.</figcaption>
	</figure>

	<h2>The problem</h2>
	<p>
		Batteries limit how far a drone can go, and bigger batteries add weight. A drone that can
		recharge along the way could stay out much longer.
	</p>
	<p>
		We continued the work of an earlier team whose drone could already perch on a power line. Its
		gripper was small and took about three seconds to close, so the pilot had to hold a very precise
		position. Its charging coil only reached around half of the line and gave about half a watt. A
		full charge would have taken more than three days.
	</p>

	<h2>The gripper</h2>
	<p>
		Two angled arms guide the line into place, then a sliding arm closes over it and locks into a
		notch. The motors only run to open and close it, so the drone can hang without using power.
	</p>
	<div class="gallery">
		<figure>
			<img
				src="/perching-drone/gripper-model.jpg"
				alt="CAD model of the gripper, with angled arms, two sliding arms, and a motor and gear on each side"
				width="434"
				height="416"
				loading="lazy"
			/>
			<figcaption>The gripper, with a motor on each side.</figcaption>
		</figure>
		<figure>
			<img
				src="/perching-drone/load-test.jpg"
				alt="Red bucket holding a dumbbell, hung from the gripper on a wooden rod"
				width="378"
				height="361"
				loading="lazy"
			/>
			<figcaption>Loading a gripper until it broke.</figcaption>
		</figure>
	</div>
	<p>
		We 3D printed the parts and loaded four versions until they broke. They held between 59 and 65
		lb, at least eight times the weight of a fully loaded drone. Each one failed at the tip of the
		slider.
	</p>
	<figure>
		<img
			src="/perching-drone/closing.jpg"
			alt="Three frames of the gripper closing, at 0, 0.25 and 0.5 seconds"
			width="877"
			height="268"
			loading="lazy"
		/>
		<figcaption>The gripper closes in half a second.</figcaption>
	</figure>

	<h2>The charging coil</h2>
	<p>
		The coil collects energy from the magnetic field around the line. Ours is split into two halves
		that close into a full ring, which captures far more of the field.
	</p>
	<figure>
		<img
			src="/perching-drone/coil-model.jpg"
			alt="CAD model of the coil and its case, hinged open with a small gear drive on one side"
			width="717"
			height="785"
			loading="lazy"
		/>
		<figcaption>An early design of the coil, its case and the gears that close it.</figcaption>
	</figure>
	<p>
		Our first coil used mild steel and gave less power than expected, most likely because of the
		steel. For the final one we used silicon steel cores from off-the-shelf current transformers,
		with thicker wire to lose less power.
	</p>
	<div class="gallery">
		<figure>
			<img
				src="/perching-drone/coil-first.jpg"
				alt="Two half rings of dark steel wrapped in copper wire"
				width="877"
				height="366"
				loading="lazy"
			/>
			<figcaption>The first coil, in mild steel.</figcaption>
		</figure>
		<figure>
			<img
				src="/perching-drone/coil-final.jpg"
				alt="Two half rings wrapped in red wire, with yellow tape at the ends"
				width="877"
				height="413"
				loading="lazy"
			/>
			<figcaption>The final coil, in silicon steel.</figcaption>
		</figure>
	</div>
	<p>
		To test it on a bench, we wrapped a wire into a 60-turn loop to act like the high current of a
		power line.
	</p>
	<figure>
		<img
			src="/perching-drone/coil-test.jpg"
			alt="Bench test with a thick loop of blue wire running through the red coil, which is connected to a light bulb"
			width="877"
			height="446"
			loading="lazy"
		/>
		<figcaption>The test setup, with the coil clamped around the loop.</figcaption>
	</figure>

	<h2>Weight and software</h2>
	<p>
		We measured the lift of one motor and propeller to set a weight limit. At 80% battery, all six
		could lift 6.33 kg, so we kept the whole drone under 3 kg.
	</p>
	<figure>
		<img
			src="/perching-drone/thrust-test.jpg"
			alt="Motor and propeller mounted on a wooden beam with a load cell and an Arduino"
			width="860"
			height="459"
			loading="lazy"
		/>
		<figcaption>
			Measuring lift with a load cell (A), an Arduino (B) and the battery (C).
		</figcaption>
	</figure>
	<p>
		An onboard Odroid computer runs ROS and sends commands to the flight controller, the gripper and
		the coil. We also built a ground station app to fly the drone and work both mechanisms. We had
		planned for the drone to find the line with a camera, but that was too much for the time we had.
	</p>

	<h2>Results</h2>
	<ul>
		<li>The gripper closes in 0.5 seconds, down from about 3.</li>
		<li>In bench tests at 700 amps, the coil gave over 80 watts, up from about half a watt.</li>
		<li>With an ideal charging circuit, a full charge would take about an hour.</li>
	</ul>
	<figure>
		<img
			src="/perching-drone/power-graph.jpg"
			alt="Line graph of coil power against line current. Measured power follows the prediction and reaches about 84 watts at 700 amps."
			width="875"
			height="703"
			loading="lazy"
		/>
		<figcaption>Measured power (red) against our prediction (black).</figcaption>
	</figure>
	<p>
		The charging circuit is the part that still needs work. It gave a fairly steady output in
		testing, but it can't handle the power the coil makes at high line currents. The next step would
		be a custom circuit board.
	</p>

	<h2>Video</h2>
	<iframe
		src="https://www.youtube-nocookie.com/embed/0xNHPTVdr3g"
		title="Team video about the perching drone"
		loading="lazy"
		allow="encrypted-media; picture-in-picture"
		allowfullscreen
	></iframe>
	<p><a href="/perching-drone/report.pdf">Read the full report (PDF, 4.3 MB)</a></p>
</article>
