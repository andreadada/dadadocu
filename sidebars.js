// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
    structorySidebar: [
    "structory/intro",
    {
        "type": "category",
        "label": "Getting started",
        "link": {"type":"generated-index","slug":"/structory/start","title":"Getting started","description":"Install, understand licensing and build your first structure."},
        "collapsed": false,
        "items": [
            "structory/installation",
            "structory/license",
            "structory/create-a-structure",
            "structory/examples"
        ]
    },
    {
        "type": "category",
        "label": "Build and configure",
        "link": {"type":"generated-index","slug":"/structory/build","title":"Build and configure","description":"Layouts, recipes, generators and visual options."},
        "collapsed": true,
        "items": [
            "structory/structure",
            "structory/options/overview",
            "structory/options/crafting",
            "structory/recipe/recipe",
            "structory/recipe/complete-examples",
            "structory/generators",
            "structory/options/storage",
            "structory/options/privacy",
            "structory/options/states",
            "structory/virtual-crafting",
            {
                "type": "category",
                "label": "Visuals and other options",
                "collapsed": true,
                "items": [
                    "structory/options/particle/configuration",
                    "structory/options/blockdisplay",
                    "structory/options/rebuild",
                    "structory/options/bag",
                    "structory/options/crate",
                    "structory/options/command",
                    "structory/options/notifyoption",
                    "structory/options/fireworkoption",
                    "structory/options/validworld",
                    "structory/premium/entitychecker",
                    "structory/options/particle/box_sized",
                    "structory/options/particle/flame_particle"
                ]
            },
            {
                "type": "category",
                "label": "Recipe reference",
                "collapsed": true,
                "items": [
                    "structory/recipe/ingredient-types",
                    "structory/recipe/result-types",
                    "structory/recipe/listeners",
                    "structory/recipe/animations-and-consumption",
                    "structory/recipe/recipe-picker-gui",
                    "structory/recipe/dependency-items",
                    "structory/recipe/parameters",
                    {
                        "type": "category",
                        "label": "Ingredient details",
                        "collapsed": true,
                        "items": [
                            "structory/recipe/ingredients/introduction",
                            "structory/recipe/ingredients/itemingredient",
                            "structory/recipe/ingredients/saveditemingredient",
                            "structory/recipe/ingredients/bagingredient",
                            "structory/recipe/ingredients/unorderedbagingredient",
                            "structory/recipe/ingredients/entityingredient",
                            "structory/recipe/ingredients/killedentityingredient",
                            "structory/recipe/ingredients/experienceingredient",
                            "structory/recipe/ingredients/vaultingredient",
                            "structory/recipe/ingredients/coinsengineingredient",
                            "structory/recipe/ingredients/ceitemingredient",
                            "structory/recipe/ingredients/ecoitemsingredient",
                            "structory/recipe/ingredients/exitemingredient",
                            "structory/recipe/ingredients/itemsadderingredient",
                            "structory/recipe/ingredients/mmoitemsingredient",
                            "structory/recipe/ingredients/nexoitemingredient",
                            "structory/recipe/ingredients/oraxenitemingredient"
                        ]
                    },
                    {
                        "type": "category",
                        "label": "Result details",
                        "collapsed": true,
                        "items": [
                            "structory/recipe/results/itemresult",
                            "structory/recipe/results/saveditemresult",
                            "structory/recipe/results/commandresult",
                            "structory/recipe/results/messageresult",
                            "structory/recipe/results/summonresult",
                            "structory/recipe/results/randomresult",
                            "structory/recipe/results/deposit",
                            "structory/recipe/results/withdraw",
                            "structory/recipe/results/coinsenginedeposit",
                            "structory/recipe/results/coinsenginewithdraw",
                            "structory/recipe/results/ceitem",
                            "structory/recipe/results/ecoitems",
                            "structory/recipe/results/exitem",
                            "structory/recipe/results/itemsadder",
                            "structory/recipe/results/mmoitems",
                            "structory/recipe/results/nexoitem",
                            "structory/recipe/results/oraxenitem"
                        ]
                    }
                ]
            }
        ]
    },
    {
        "type": "category",
        "label": "Server administration",
        "link": {"type":"generated-index","slug":"/structory/admin","title":"Server administration","description":"Commands, configuration, backups and troubleshooting."},
        "collapsed": true,
        "items": [
            "structory/admin-gui",
            "structory/commands/commands",
            "structory/configuration",
            "structory/saved-items",
            "structory/placeholders",
            "structory/persistence",
            "structory/recipe/migration-notes",
            "structory/runtime-self-tests",
            "structory/troubleshooting"
        ]
    },
    "structory/developer-api",
    {
        "type": "link",
        "label": "Release notes",
        "href": "/structory-changelog"
    }
],
    dadaGravesSidebar: [
        {type: 'autogenerated', dirName: 'dadagraves'},
        {
            type: 'link',
            label: 'Changelog',
            href: '/dadagraves-changelog',
        }
    ],
    dadaEventDirectorSidebar: [
        {type: 'autogenerated', dirName: 'eventdirector'}
    ],
    dadaProgressionsSidebar: [
        {type: 'autogenerated', dirName: 'dadaprogressions'},
        {
            type: 'link',
            label: 'Changelog',
            href: '/dadaprogressions-changelog',
        }
    ],
    dadaDndSidebar: [
        {type: 'autogenerated', dirName: 'dnd'}
    ],
};

export default sidebars;
