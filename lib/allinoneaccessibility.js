module.exports = (hexo) => () => {
    if (!hexo.config.allinoneaccessibility) {
        return '';
    }
    header = '';
    if (hexo.config.allinoneaccessibility.allinoneaccessibility) {
        header += inject_allinoneaccessibility(hexo.config.allinoneaccessibility.allinoneaccessibility);
    }
    return header
  };

function inject_allinoneaccessibility(config) {
    const { enable, measurement_id } = config;

    if (!enable) {
        return '';
    }

    return `<!-- Google tag (gtag.js) begins-->
    <script id="aioa-adawidget" src="https://www.skynettechnologies.com/accessibility/js/all-in-one-accessibility-js-widget-minify.js?colorcode=#420083&token=&position=bottom_right"></script>
    <!-- Google tag (gtag.js) ends-->
    `;
}
