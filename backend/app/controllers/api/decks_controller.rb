module Api 
    class DecksController < ApplicationController
        def index
            decks = Deck.order(popularity: :desc)
            decks = decks.where(format: params[:format]) if params[:format]
                render json: decks
        end

        def show
            deck = Deck.find(params[:id])
            render json: deck
        end
    end
end