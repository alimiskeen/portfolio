<article>
	<p class="summary">
		A ballast system that lets a drone travel underwater. It draws water into a syringe to make the
		drone heavier until it reaches neutral buoyancy, where it neither sinks nor floats.
	</p>
	<figure>
		<img
			src="/ballast/prototype.jpg"
			alt="Hand holding the prototype: a large syringe joined to a gray housing with a star-shaped gear, a chain and a motor"
			width="1164"
			height="662"
		/>
		<figcaption>
			The prototype, with the chain pushing the plunger to the end of the syringe.
		</figcaption>
	</figure>
	<h2>The problem</h2>
	<p>
		I wanted a ballast system that was accurate and took up little space. Taking in water was only
		half of the goal. The system also had to know how much water it was holding.
	</p>
	<p>
		Water pumps were very large, and a solid rod long enough to move the syringe plunger would have
		taken up too much room. So I came up with another way to drive it.
	</p>
	<h2>The design</h2>
	<p>
		The plunger is driven by a chain that bends in only one direction. When it pushes, the chain
		stays straight and puts steady force on the plunger. When it pulls back, it curls around the
		gear and folds out of the way.
	</p>
	<figure>
		<img
			src="/syringe.jpg"
			alt="CAD render of the system upright, with the chain wrapped over the gear and hanging beside the clear syringe"
			width="683"
			height="998"
			loading="lazy"
		/>
		<figcaption>With the plunger pulled back, the chain folds down beside the syringe.</figcaption>
	</figure>
	<p>
		An encoder on the motor tracks how far it has turned. That gives the position of the plunger,
		and so the amount of water in the syringe.
	</p>
	<p>
		It was made for an <a href="/work/aquatic">aerial-aquatic drone</a>, which uses four of these
		syringes to sink and stay level. The test robot for that project used two, each holding up to
		100 ml of water.
	</p>

	<h2>Demo</h2>
	<figure>
		<iframe
			src="https://www.youtube-nocookie.com/embed/ULOETPBBdaI"
			title="Demo: the chain moving the plunger along the syringe"
			loading="lazy"
			allow="encrypted-media; picture-in-picture"
			allowfullscreen
		></iframe>
		<figcaption>The chain moving the plunger.</figcaption>
	</figure>
	<figure>
		<iframe
			src="https://www.youtube-nocookie.com/embed/dxw63M4pK3Q"
			title="Demo: the ballast system running with water"
			loading="lazy"
			allow="encrypted-media; picture-in-picture"
			allowfullscreen
		></iframe>
		<figcaption>Running with water.</figcaption>
	</figure>
</article>
