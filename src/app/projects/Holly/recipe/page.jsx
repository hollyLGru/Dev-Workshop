export default function recipePage() {
  return (
    <div>
      <h1>Classic Banana Bread</h1>

      <div>
        <h2>Description</h2>
        <p>
          A soft, sweet loaf that uses up very ripe bananas. The crumb stays
          moist for days, and it tastes even better toasted the next morning.
        </p>
        <p>
          Makes one 9 by 5 inch loaf. About 15 minutes to mix and 55 minutes to
          bake.
        </p>
      </div>

      <div>
        <h2>Ingredients</h2>

        <h3>Dry</h3>
        <ul>
          <li>1 3/4 cups all-purpose flour</li>
          <li>1 teaspoon baking soda</li>
          <li>1/2 teaspoon salt</li>
          <li>1/2 teaspoon ground cinnamon</li>
        </ul>

        <h3>Wet</h3>
        <ul>
          <li>3 very ripe bananas, mashed</li>
          <li>1/2 cup unsalted butter, melted</li>
          <li>3/4 cup brown sugar</li>
          <li>2 large eggs</li>
          <li>1 teaspoon vanilla extract</li>
          <li>1/4 cup plain yogurt</li>
        </ul>

        <h3>Mix-ins</h3>
        <ul>
          <li>1/2 cup chopped walnuts</li>
          <li>1/2 cup chocolate chips</li>
        </ul>
      </div>

      <div>
        <h2>Steps</h2>

        <h3>Get ready</h3>
        <ol className="list-decimal pl-5">
          <li>Heat the oven to 350°F.</li>
          <li>Grease a 9 by 5 inch loaf pan.</li>
          <li>Mash the bananas in a large bowl until mostly smooth.</li>
        </ol>

        <h3>Mix the batter</h3>
        <ol className="list-decimal pl-5">
          <li>
            Stir the melted butter, brown sugar, eggs, vanilla, and yogurt into
            the bananas.
          </li>
          <li>
            In another bowl, whisk the flour, baking soda, salt, and cinnamon.
          </li>
          <li>
            Add the dry ingredients to the wet ingredients and stir until just
            combined.
          </li>
          <li>Fold in the walnuts and chocolate chips.</li>
        </ol>

        <h3>Bake</h3>
        <ol className="list-decimal pl-5">
          <li>Pour the batter into the pan and smooth the top.</li>
          <li>Bake for 50 to 60 minutes, until a toothpick comes out clean.</li>
          <li>
            Cool in the pan for 10 minutes, then turn the loaf out onto a rack.
          </li>
          <li>Slice once it is cool enough to hold together.</li>
        </ol>
      </div>

      <div>
        <h2>After baking</h2>

        <h3>Storage</h3>
        <h4>On the counter</h4>
        <p>
          Wrap the cooled loaf and keep it at room temperature for up to 3 days.
        </p>

        <h4>In the freezer</h4>
        <p>
          Freeze slices for up to 2 months. Toast one straight from the freezer.
        </p>

        <h5>A small tip</h5>
        <p>The riper the bananas, the sweeter and more tender the bread.</p>
      </div>
    </div>
  )
}
