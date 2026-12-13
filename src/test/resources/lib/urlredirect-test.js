var t = require('/lib/xp/testing');

var currentContent = null;

t.mock('/lib/xp/portal', {
    getContent: function () {
        return currentContent;
    }
});

var urlredirect = require('/lib/urlredirect');

function withUrl(url) {
    currentContent = {data: url === undefined ? {} : {url: url}};
}

exports.testRedirectsInLiveMode = function () {
    withUrl('https://enonic.com');

    var response = urlredirect.get({mode: 'live'});

    t.assertEquals('https://enonic.com', response.redirect);
    t.assertEquals(false, response.applyFilters);
    t.assertEquals(false, response.postProcess);
    t.assertNull(response.body);
};

exports.testDisabledInPreviewMode = function () {
    withUrl('https://enonic.com');

    var response = urlredirect.get({mode: 'preview'});

    t.assertNull(response.redirect);
    t.assertEquals('text/html', response.contentType);
    t.assertTrue(response.body.indexOf('has been disabled inside Content Studio') >= 0);
    t.assertTrue(response.body.indexOf('<a href="https://enonic.com" target="_blank">https://enonic.com</a>') >= 0);
};

exports.testDisabledInEditMode = function () {
    withUrl('https://enonic.com');

    var response = urlredirect.get({mode: 'edit'});

    t.assertNull(response.redirect);
    t.assertTrue(response.body.indexOf('has been disabled inside Content Studio') >= 0);
};

exports.testNoUrlConfigured = function () {
    withUrl(undefined);

    var response = urlredirect.get({mode: 'live'});

    t.assertNull(response.redirect);
    t.assertEquals('text/html', response.contentType);
    t.assertTrue(response.body.indexOf('No URL configured') >= 0);
};

exports.testEmptyUrlConfigured = function () {
    withUrl('');

    var response = urlredirect.get({mode: 'live'});

    t.assertNull(response.redirect);
    t.assertTrue(response.body.indexOf('No URL configured') >= 0);
};
