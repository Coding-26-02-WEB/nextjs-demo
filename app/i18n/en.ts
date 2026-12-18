// set the default locale for the application
export const defaultLocale = "en-US";
// define the textlines
// copy the lines from the default locale and translate them to the target language
// the keys must be the same as in the default locale
// Fomat:
// scope: {
//   key: "translated text",
//   ...
// },
// ...
export const en = {
    common: {
        pokemon: "Pokémon",
        types: "Types",
        team: "Team",
        profile: "Profile",
        seeAll: "See all →",
    },
    layout: {
        title: "Pokédex",
        description: "Browse Pokémon, learn about their types, and build your own team.",
        dataFrom: "Data from",
    },
    home: {
        tagline: "Gotta look them all up.",
        introduction: "Browse Pokémon, learn their types, and put together your own team.",
        featuredPokemon: "Featured Pokémon",
        features: {
            pokemon: {
                title: "Browse Pokémon",
                description: "Search the first 150 Pokémon and open any of them to see its details and shiny sprite.",
            },
            types: {
                title: "Explore types",
                description: "See what each type is strong and weak against, and which Pokémon have that type.",
            },
            team: {
                title: "Build your team",
                description: "Log in to save your favorite Pokémon to your team.",
            },
        },
    },
    auth: {
        logIn: "Log in",
        logOut: "Log out",
        logInDescription: "Log in to your Pokémon account.",
        signUp: "Sign up",
        signUpDescription: "Create a Pokémon account.",
        name: "Name",
        email: "Email",
        password: "Password",
        createAccount: "Create account",
        creatingAccount: "Creating account…",
        signUpFailed: "Sign-up failed.",
        noAccount: "No account yet?",
        alreadyHaveAccount: "Already have an account?",
    },
    pokemon: {
        listTitle: "Pokémon list",
        listDescription: "Browse and search the first 150 Pokémon.",
        searchPlaceholder: "Search Pokémon…",
        loading: "Loading Pokémon…",
        random: "Random Pokémon",
        addToTeam: "Add to team",
        notFound: "Pokémon not found",
        noResults: "No Pokémon found.",
        filterByType: "Filter by type",
        typeListLabel: (types: readonly string[]) => `Types: ${types.join(", ")}`,
        allTypes: "All",
        backToList: "Back to the Pokémon list",
    },
    types: {
        listDescription: "Browse the list of Pokémon types.",
        searchPlaceholder: "Search types…",
        loading: "Loading types…",
        loadingDetail: "Loading Pokémon type…",
        allTypes: "← All types",
        typeLabel: (id: number) => `Pokémon type #${id}`,
        pokemonCount: (count: number) => count === 1
            ? "1 Pokémon belongs to this type."
            : `${count} Pokémon belong to this type.`,
        damageRelations: "Damage relations",
        strongAgainst: "Strong against",
        weakAgainst: "Weak against",
        noRelations: "None",
        noPokemon: "No Pokémon found for this type.",
    },
    team: {
        title: "My team",
        description: "View and manage your Pokémon team.",
        loading: "Loading team…",
        empty: "Your team is empty. Add some Pokémon!",
        remove: "Remove",
    },
    profile: {
        loading: "Loading profile…",
        teamSize: "Team size",
        memberSince: "Member since",
        viewTeam: "View my team",
    },
    errors: {
        heading: "Something went wrong",
        description: "We couldn't complete your request.",
        retry: "Try again",
        pageNotFound: "Page not found",
        backToHome: "Back to the homepage",
    },
};

export type MessageCatalog = typeof en;
