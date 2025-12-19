class CreateDecks < ActiveRecord::Migration[8.0]
  def change
    create_table :decks do |t|
      t.string :name
      t.string :archetype
      t.string :format
      t.float :winrate
      t.integer :popularity
      t.string :source

      t.timestamps
    end
  end
end
