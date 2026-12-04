require "test_helper"

class LandingControllerTest < ActionDispatch::IntegrationTest
  test "root renders the landing page" do
    get root_url

    assert_response :success
    assert_includes response.body, "Landing/Index"
  end
end
