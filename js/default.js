jQuery(document).ready(function($) {

    $('form[name="pf-search-form"]').on('submit', function(e) {

        // Get search field and trim whitespace
        var searchField = $('#input-gmuw_pf_search');
        var searchValue = searchField.val().trim();

        // Remove any previous validation message
        $('.pf-search-error').remove();

        // Validate search field
        if (searchValue.length === 0) {

            e.preventDefault();
            searchField.after('<div class="pf-search-error">Please enter a search term.</div>');

        } else if (searchValue.length < 2) {

            e.preventDefault();
            searchField.after('<div class="pf-search-error">Please enter at least 2 characters.</div>');

        }

    });

});
