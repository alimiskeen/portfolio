<article>
	<p class="summary">
		A design for a four-propeller drone that flies through the air and travels underwater. It takes
		in water to sink, then moves that water around to stay level.
	</p>
	<p>
		I worked on it with Arthur Steur and Dr. Mark A. Minor at the University of Utah, through the
		Undergraduate Research Opportunities Program.
	</p>
	<figure>
		<img
			src="/Capture1.jpg"
			alt="CAD model of the drone with its cap lifted, showing four arms, the electronics mount and the tank below"
			width="1017"
			height="840"
		/>
		<figcaption>The drone with its cap lifted off the tank.</figcaption>
	</figure>

	<h2>The problem</h2>
	<p>
		Undersea cables and oil pipelines need upkeep far from shore. Pushing a robot through water
		takes so much energy that it can't go far on one battery charge. A drone could fly most of the
		way, then dive.
	</p>
	<p>
		An earlier drone, the Loon Copter, already sinks by taking in water. But doing useful work
		underwater takes a robot arm. When the arm moves, the weight shifts and the drone tilts. The
		Loon Copter has no way to correct for that.
	</p>

	<h2>The design</h2>
	<p>
		We based our design on the Loon Copter, but used four water containers instead of one. When the
		arm reaches out, water moves to the opposite side. That keeps the center of mass below the
		center of buoyancy, so the drone stays level.
	</p>
	<figure>
		<img
			src="/aquatic-drone/balance.jpg"
			alt="Diagram of four syringes seen from above. Arm straight out: the two back syringes are full. Arm to one side: the two on the opposite side are full."
			width="995"
			height="625"
			loading="lazy"
		/>
		<figcaption>
			Where the water goes (blue) when the arm is straight out (A) or to the side (B).
		</figcaption>
	</figure>
	<p>
		Four pumps wouldn't fit in the tank, and they were too slow to keep up with the arm. Instead,
		each container is a syringe driven by a <a href="/work/ballast">one-way chain</a>, which folds
		away beside the syringe as it fills.
	</p>
	<p>
		The tank is 28.5 cm tall and designed to be 3D printed. Two "ears" along its side hold the
		syringes as far from the center as possible, which gives the water more leverage. The cap seals
		with O-rings and holds the battery, a Raspberry Pi, a Teensy 4.1 and eight motor controllers.
	</p>
	<figure>
		<img
			src="/aquatic-drone/tank.jpg"
			alt="CAD model of the open tank, a wide tube with two smaller rounded channels along the bottom"
			width="917"
			height="674"
			loading="lazy"
		/>
		<figcaption>The tank. The two channels at the bottom are the "ears".</figcaption>
	</figure>

	<h2>The test robot</h2>
	<p>
		Before the full drone, we built a simpler robot to study how a moving arm affects balance. It
		used off-the-shelf parts so we could work remotely during COVID-19.
	</p>
	<p>
		The body is a 72 oz acrylic jar with a 100 ml syringe on each side. A servo swings an arm with a
		100 g weight, steered by a joystick. A PD controller moves the syringes to match the position of
		the arm.
	</p>
	<div class="gallery">
		<figure>
			<img
				src="/aquatic-drone/test-robot.jpg"
				alt="Clear jar on its side, packed with syringes, wiring and a circuit board"
				width="1200"
				height="1003"
				loading="lazy"
			/>
			<figcaption>The test robot. The tape keeps the tubes clear of the arm.</figcaption>
		</figure>
		<figure>
			<img
				src="/aquatic-drone/test-robot-arm.jpg"
				alt="End of the jar, with a servo turning a short arm that holds a metal weight"
				width="591"
				height="619"
				loading="lazy"
			/>
			<figcaption>The servo, the arm and its weight.</figcaption>
		</figure>
	</div>

	<h2>Where it ended up</h2>
	<p>
		When we wrote our report, the test robot floated but wasn't finished. Water had leaked in, most
		likely around the syringe inlets. It also sat at a tilt, because its center of mass was not
		directly below its center of buoyancy.
	</p>
	<figure>
		<img
			src="/aquatic-drone/floating.jpg"
			alt="Test robot floating at a slight tilt in a clear plastic tub of water"
			width="949"
			height="598"
			loading="lazy"
		/>
		<figcaption>The test robot floating at a slight tilt.</figcaption>
	</figure>
	<figure>
		<img
			src="/aquatic-drone/center-of-mass.jpg"
			alt="Side view of the test robot model, with the center of mass marked below and to the left of the center of buoyancy"
			width="939"
			height="432"
			loading="lazy"
		/>
		<figcaption>
			The center of mass (black and white dot) sits off to the left of the center of buoyancy.
		</figcaption>
	</figure>
	<p>
		The next steps were to seal the inlets with rubber grommets and add weight to level it. The full
		drone was mostly CAD at that point, with the parts bought and ready to assemble.
	</p>
	<p><a href="/aquatic-drone/report.pdf">Read the full report (PDF, 2.7 MB)</a></p>
</article>
